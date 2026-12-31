import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,j}from"./zIndexSlice-Dai-XJdE.js";import{n as e,t as o}from"./Legend-DYhjwkXx.js";import{n as s,t as c}from"./Tooltip--Obfbny1.js";import{n as l,t as u}from"./CartesianGrid-BhP-akBb.js";import{n as d,t as f}from"./Area-D9Caylbq.js";import{n as p,t as m}from"./XAxis-D6N-L2CK.js";import{n as h,t as g}from"./YAxis-0R5m2stv.js";import{n as _,t as v}from"./AreaChart-DBe-hwJu.js";import{n as y,t as b}from"./ComposedChart-BScV_sWq.js";import{r,t as S}from"./Page-C-AoOFnq.js";import{n as C,t as w}from"./utils-CM7sTEwt.js";import{n as T,t as E}from"./ComposedChartArgs-c5pJ3hO1.js";var D,O,k,x,i;function M(){return(M=n((()=>{D=a(t()),y(),d(),j(),e(),s(),p(),h(),_(),l(),S(),C(),T(),O={component:b},k={render:a=>D.createElement(A,{width:`100%`,height:300},D.createElement(b,{margin:{top:20,right:20,bottom:20,left:20},data:r},D.createElement(f,{isAnimationActive:!1,dataKey:`uv`,...a}),D.createElement(o,null),D.createElement(m,{dataKey:`name`}),D.createElement(g,null),D.createElement(c,null))),args:w(E),parameters:{docs:{description:{story:`You can tab to this chart. From there, you can use the arrow keys to navigate along the chart.`}}}},x={render:()=>{let[a,n]=D.useState(!0);return D.createElement(`div`,null,D.createElement(`button`,{type:`button`,onClick:()=>n(!a)},`Toggle Tooltip`),D.createElement(v,{width:500,height:400,data:r,margin:{top:10,right:30,left:0,bottom:0}},D.createElement(u,{strokeDasharray:`3 3`}),D.createElement(m,{dataKey:`name`}),D.createElement(g,null),D.createElement(f,{type:`monotone`,dataKey:`uv`,stackId:`1`,stroke:`#8884d8`,fill:`#8884d8`}),D.createElement(f,{type:`monotone`,dataKey:`pv`,stackId:`1`,stroke:`#82ca9d`,fill:`#82ca9d`}),D.createElement(f,{type:`monotone`,dataKey:`amt`,stackId:`1`,stroke:`#ffc658`,fill:`#ffc658`}),a&&D.createElement(c,null)))},args:{}},i=[`AreaChartWithAccessibilityLayer`,`AccessibleWithButton`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={300}>
        <ComposedChart margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <Area isAnimationActive={false} dataKey="uv" {...args} />
          {/* All further components are added to show the interaction with the Area properties */}
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: getStoryArgsFromArgsTypesObject(ComposedChartArgs),
  parameters: {
    docs: {
      description: {
        story: 'You can tab to this chart. From there, you can use the arrow keys to navigate along the chart.'
      }
    }
  }
}`,...k.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [toggle, setToggle] = useState(true);
    return <div>
        <button type="button" onClick={() => setToggle(!toggle)}>
          Toggle Tooltip
        </button>

        <AreaChart width={500} height={400} data={pageData} margin={{
        top: 10,
        right: 30,
        left: 0,
        bottom: 0
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Area type="monotone" dataKey="uv" stackId="1" stroke="#8884d8" fill="#8884d8" />
          <Area type="monotone" dataKey="pv" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
          <Area type="monotone" dataKey="amt" stackId="1" stroke="#ffc658" fill="#ffc658" />
          {toggle && <Tooltip />}
        </AreaChart>
      </div>;
  },
  args: {}
}`,...x.parameters?.docs?.source}}}})))()}M();export{x as AccessibleWithButton,k as AreaChartWithAccessibilityLayer,i as __namedExportsOrder,O as default};