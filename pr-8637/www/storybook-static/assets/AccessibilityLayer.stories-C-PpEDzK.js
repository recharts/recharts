import{r as A,R as t}from"./iframe-By8qh7SO.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-Bi8FXjYO.js";import{A as E}from"./AreaChart-Bqi1JbCD.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-citnZ2BZ.js";import{X as g}from"./XAxis-DZAssLIi.js";import{Y as h}from"./YAxis-DxBcd82g.js";import{A as a}from"./Area-ClpVIGx_.js";import{T as u}from"./Tooltip-BFnQybWk.js";import{R as k}from"./zIndexSlice-DYvehdKD.js";import{L as v}from"./Legend-BSfd83ER.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-8JRUcZyg.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CLyUm9e_.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./CartesianAxis-C6uXpSOO.js";import"./tags-1ets24TJ.js";import"./Layer-UZpy6dgC.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./Label-D57gUSEZ.js";import"./types-Bht9R2B7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-Duh4fGTO.js";import"./dataEntryStyles-C2Od05qo.js";import"./ActivePoints-CTsNPQMA.js";import"./Dot--Looyrtl.js";import"./Symbols-Xee4xetd.js";import"./symbol-DaUgGUZM.js";import"./path-BBMZd4YL.js";import"./activeStyles-Co4xid9S.js";import"./useAnimationId-Did7KwJ3.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./Curve-CcnOEgUr.js";import"./step-7DsiQhcv.js";import"./useEffectiveDataKey-BD_ET-sv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CTE3iLjF.js";import"./Rectangle-5i3H5D3l.js";import"./util-Dxo8gN5i.js";import"./Sector-CvX1W39z.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var s,p,c;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,St as __namedExportsOrder,Rt as default};
