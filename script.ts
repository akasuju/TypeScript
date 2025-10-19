const ID = (id: number | string) => {
  console.log("ID:" + id);
};
ID(232323232323);

type IDFieldType = string | number;

interface BusinessPartner {
  Pname: string;
  creditscore: number;
}

interface UserIdentity {
  id: number;
  email: string;
}

type Employee = BusinessPartner & UserIdentity;

const signcontract = (employee: Employee) => {
  console.log(
    "Name of business man" + employee.Pname,
    "having email" + employee.email,
    "has credit score" + employee.creditscore
  );
};
signcontract({
  id: 54,
  Pname: "sujan",
  email: "sujan@gmail.com",
  creditscore: 820,
});
console.log("hello");
