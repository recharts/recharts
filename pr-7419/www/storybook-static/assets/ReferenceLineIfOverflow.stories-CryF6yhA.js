import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as _,j as i}from"./zIndexSlice-Dai-XJdE.js";import{n as e,t as o}from"./ReferenceLine-1_qeMrmF.js";import{n as s,t as c}from"./CartesianGrid-BhP-akBb.js";import{n as l,t as u}from"./Line-hl4EPgv4.js";import{n as d,t as f}from"./XAxis-D6N-L2CK.js";import{n as p,t as m}from"./YAxis-0R5m2stv.js";import{n as h,t as g}from"./ComposedChart-BScV_sWq.js";import{r,t as v}from"./Page-C-AoOFnq.js";var y,b,x,S,C,w;function T(){return(T=n((()=>{y=a(t()),h(),l(),e(),s(),d(),p(),i(),v(),{expect:b,within:x}=__STORYBOOK_MODULE_TEST__,S={title:`Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow`},C={render:()=>y.createElement(_,{width:`100%`,height:500},y.createElement(g,{data:r,margin:{top:5,right:30,left:20,bottom:5}},y.createElement(c,{strokeDasharray:`3 3`}),y.createElement(f,{dataKey:`name`}),y.createElement(m,{type:`number`}),y.createElement(u,{dataKey:`uv`}),y.createElement(o,{ifOverflow:`extendDomain`,y:1700}))),play:async({canvasElement:a})=>{let{findByText:n}=x(a);b(await n(`1800`)).toBeInTheDocument()}},w=[`IfOverflow`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as IfOverflow,w as __namedExportsOrder,S as default};