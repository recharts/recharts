import{R as t}from"./iframe-B_nll4Oq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-6CRZKymF.js";import{R as l}from"./zIndexSlice-D8szlU2Q.js";import{C as x}from"./ComposedChart-qqdHvkE_.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DqwWRUM4.js";import{L as a}from"./Line-QRw0V7xY.js";import{X as c}from"./XAxis-BQs1kM8N.js";import{T as g}from"./Tooltip-D8aCn-e0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dj40K6lZ.js";import"./get-DkFe6FfX.js";import"./Label-Dq1ARsxx.js";import"./Text-Dq7UNNQE.js";import"./ZIndexLayer-B5MDS8QK.js";import"./index-DqYjmyuI.js";import"./index-C9Hlw0l2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CdjT7y4u.js";import"./redux-toolkit.esm-juQZlVn5.js";import"./axisSelectors-BMr9kRGu.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CTD1HNya.js";import"./tags-1ets24TJ.js";import"./Layer-D8ksJXKW.js";import"./types-CYRkbHnY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cbt5JpjU.js";import"./index-DEmHmeIX.js";import"./index-DRsBtIKv.js";import"./RechartsWrapper-GfX8J1HA.js";import"./index-Cj262hKb.js";import"./fillDefinitions-CQ68mGvj.js";import"./CartesianChart-BOfU25Ri.js";import"./chartDataContext-I6j3dPxk.js";import"./CategoricalChart-3TV28ua7.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-QQJKEWRD.js";import"./Rectangle-WCc0WWWJ.js";import"./useAnimationId-C3bOMqlO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-QlhTl40R.js";import"./tooltipContext-BC7r6Dg4.js";import"./ErrorBarContext-wwbCVxLW.js";import"./activeStyles-CwTEgsdT.js";import"./SetGraphicalItem-C8H8PW8R.js";import"./getZIndexFromUnknown-CotM0STT.js";import"./useEffectiveDataKey-DOR49qlY.js";import"./useIsDotOffScreen-BXk49ZRB.js";import"./Curve-Dw3-yyaB.js";import"./step-CzOuqI6B.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BBl-20_x.js";import"./Dot-D_1YJqZz.js";import"./Symbols-D4eA6DeH.js";import"./symbol-X4yqBvyP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-9Uk0zA0N.js";import"./Sector-EFq89GnN.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
