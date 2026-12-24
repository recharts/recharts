import{R as t}from"./iframe-BHU9HpEU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DAeo0rAn.js";import{R as l}from"./zIndexSlice-83DMiCtJ.js";import{C as x}from"./ComposedChart-D722kByB.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BlBjTRbU.js";import{L as a}from"./Line-CmnuSgi9.js";import{X as c}from"./XAxis-D7D4QOeK.js";import{T as g}from"./Tooltip-DslBz30N.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqEqTYQF.js";import"./get-DkFe6FfX.js";import"./Label-DeGry-jL.js";import"./Text-c_ZzMF0e.js";import"./ZIndexLayer-CCC2MQAZ.js";import"./index-BlgD0HLw.js";import"./index-CnrO53Ku.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B0499V1F.js";import"./redux-toolkit.esm-SxS6fDmV.js";import"./axisSelectors-UhIs8iZv.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CDZx-FUI.js";import"./tags-1ets24TJ.js";import"./Layer-D6tehOYO.js";import"./types--LXKHvQ1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-T8GFy8TI.js";import"./index-8YxJ6YV1.js";import"./index-B527PBbr.js";import"./RechartsWrapper-ChnVUSjw.js";import"./index-CFIF6jiC.js";import"./fillDefinitions-BzrR8W6V.js";import"./CartesianChart-CfFUgFxO.js";import"./chartDataContext-DeWWqLsi.js";import"./CategoricalChart-D3RZtzWg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Br0l5907.js";import"./Rectangle-haHW9hMN.js";import"./useAnimationId-Br1JWR4Y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyXZvzBR.js";import"./tooltipContext-_n3vgdgf.js";import"./ErrorBarContext-Ct0y-tfi.js";import"./activeStyles-LXcNGpcF.js";import"./SetGraphicalItem-DFhcugcD.js";import"./getZIndexFromUnknown-BLGLh-f0.js";import"./useEffectiveDataKey-CcmjYb0s.js";import"./useIsDotOffScreen-C2dIsTJi.js";import"./Curve-BKSw7W29.js";import"./step-CY9vd3_i.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BGljpVqB.js";import"./Dot-CIjBc4oc.js";import"./Symbols-CZGAfAZy.js";import"./symbol-CuuFcES7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D3snSg7o.js";import"./Sector-BctO40mx.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
