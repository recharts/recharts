import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as h,j as i}from"./zIndexSlice-V8uPcAtV.js";import{n as e,t as o}from"./ReferenceDot-CNfTn6g0.js";import{n as s,t as c}from"./CartesianGrid-L2XpKIIB.js";import{n as l,t as u}from"./XAxis-DZviH18s.js";import{n as d,t as f}from"./YAxis-BqIOvm_R.js";import{n as p,t as m}from"./ComposedChart-Dvy305F7.js";import{r,t as g}from"./Page-C-AoOFnq.js";var _,v,y,b,x,S;function C(){return(C=n((()=>{_=a(t()),p(),e(),s(),l(),d(),i(),g(),{expect:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Examples/cartesian/Reference Dot/If Overflow`},x={render:()=>_.createElement(h,{width:`100%`,height:500},_.createElement(m,{data:r,margin:{top:5,right:30,left:20,bottom:5}},_.createElement(c,{strokeDasharray:`3 3`}),_.createElement(u,{dataKey:`name`}),_.createElement(f,{type:`number`}),_.createElement(o,{ifOverflow:`extendDomain`,x:`Page E`,y:1700,r:100}))),play:async({canvasElement:a})=>{let{findByText:n}=y(a);v(await n(`1800`)).toBeInTheDocument()}},S=[`IfOverflow`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as IfOverflow,S as __namedExportsOrder,b as default};