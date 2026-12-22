import{R as t}from"./iframe-CK6J3DkB.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CL_ooGzj.js";import{R as l}from"./zIndexSlice-CDU2g-J8.js";import{C as x}from"./ComposedChart-CFkq0t6m.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BXwVJEEa.js";import{L as a}from"./Line-BjIR0UOT.js";import{X as c}from"./XAxis-Dq_2p1Sm.js";import{T as g}from"./Tooltip-Bjs5KqKc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvi7PCRd.js";import"./get-DkFe6FfX.js";import"./Label-CEQH-NTy.js";import"./Text-D9xnruMQ.js";import"./ZIndexLayer-NTSiUcO9.js";import"./index-C2Hxn2WF.js";import"./index-DFIOV45B.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dyb3PDap.js";import"./redux-toolkit.esm-r6Bt4QIf.js";import"./axisSelectors-NPoY8o7t.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis--W5N3-WJ.js";import"./tags-1ets24TJ.js";import"./Layer--cx2b8LL.js";import"./types-T1FRzLLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D34KxqIF.js";import"./index-D6oCB_qg.js";import"./index-Coc82TAL.js";import"./RechartsWrapper-8mHwza0p.js";import"./index-B2e2fhts.js";import"./fillDefinitions-nOnxqWQt.js";import"./CartesianChart-xeQb9qNC.js";import"./chartDataContext-YbukMX8X.js";import"./CategoricalChart-K7Dl-cVC.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-SS_MKm9G.js";import"./Rectangle-BGV4tKwu.js";import"./useAnimationId-k-btf-5V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dg70uLyi.js";import"./tooltipContext-YVPkPxmM.js";import"./ErrorBarContext-DlLQUbhU.js";import"./activeStyles-D5flR2ro.js";import"./SetGraphicalItem-B9_5dUVx.js";import"./getZIndexFromUnknown-BH9Amq-b.js";import"./useEffectiveDataKey-B39MIBbM.js";import"./getMaxDotSize-D4L4hzEw.js";import"./Curve-BqtPLZcQ.js";import"./step-DmmuLl7n.js";import"./path-BBMZd4YL.js";import"./ActivePoints-GYfdK5mO.js";import"./Dot-BBheJR0U.js";import"./Symbols-Edskb8L2.js";import"./symbol-DsHcTQ77.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C2Zoh8JH.js";import"./Sector-H-rJjJJ5.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
