export type Menu = {
  id: string;
  name: string;
  subname: Array<SubMenu>;
};

type SubMenu = {
  sub: string;
};
