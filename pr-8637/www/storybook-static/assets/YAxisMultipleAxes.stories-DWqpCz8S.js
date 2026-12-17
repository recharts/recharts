import{R as t}from"./iframe-C_ZUne4V.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-COvp4J-4.js";import{R as l}from"./zIndexSlice-ByAxs1Yb.js";import{C as x}from"./ComposedChart-CEuTKruJ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CDmAA0x2.js";import{L as a}from"./Line-U3avtz27.js";import{X as c}from"./XAxis-KYJyRJ9V.js";import{T as g}from"./Tooltip-CpxNSStV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./Label-DABxAoYM.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRku_jks.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./axisSelectors-CNgyiH1g.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-dXL7UU3D.js";import"./tags-1ets24TJ.js";import"./Layer-qUe5c4Pw.js";import"./types-C8emQewL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CocGB4Zy.js";import"./index-COJ8zEZY.js";import"./RechartsWrapper-C7Q7BuWb.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-JN573F-v.js";import"./Rectangle-Z4o8xtHg.js";import"./useAnimationId-8B_SvI0K.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./tooltipContext-Cp7J_7ix.js";import"./ErrorBarContext-DsVssA69.js";import"./activeStyles-9gEEK7mz.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./getZIndexFromUnknown-BmIdX_Ns.js";import"./useEffectiveDataKey-BAw5iZDT.js";import"./getMaxDotSize-l27KwiuR.js";import"./Curve-GXhok_Ac.js";import"./step-D16a3x70.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BdKpsxMs.js";import"./Dot-BQPzYhWr.js";import"./Symbols-CtgLBLpj.js";import"./symbol-8THK6fzq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-96pXrz30.js";import"./Sector-DXdOXiO_.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
