import{R as t}from"./iframe-Dem6403D.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DyEIRAv6.js";import{R as l}from"./zIndexSlice-ChSa_LWU.js";import{C as x}from"./ComposedChart-DDQ4Fucp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D8yx1gqZ.js";import{L as a}from"./Line-DJlwp9Vi.js";import{X as c}from"./XAxis-BlKGur_l.js";import{T as g}from"./Tooltip-BlHXW4TC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-g7ahW8JC.js";import"./get-cmkoey9f.js";import"./Label-D96q3lPa.js";import"./Text-Cj8MWPZB.js";import"./ZIndexLayer-BA0RwsFF.js";import"./index-CI2v-OHi.js";import"./index-C8kYWl08.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BaYZz0Db.js";import"./redux-toolkit.esm-D9WW1nuK.js";import"./axisSelectors-BL9j1q_s.js";import"./diverging-WYb3Gpzc.js";import"./CartesianAxis-Cf-kMOxY.js";import"./Layer-dci7yhTV.js";import"./types-DJvVr2ik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BZ-M56u2.js";import"./index-DOOqjhir.js";import"./index-oNHOIOQ3.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DWiBkmNT.js";import"./index-BGsw0Ftv.js";import"./fillDefinitions-DuiUWmO_.js";import"./CartesianChart-BmLE9-Ti.js";import"./chartDataContext-CrgErRNV.js";import"./CategoricalChart-94EyDXjC.js";import"./dataEntryStyles-Bf_o_Lvy.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CSokdeEe.js";import"./useAnimationId-BDxQsmUM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DXEY5ZCy.js";import"./tooltipContext-CfL1NiFj.js";import"./ErrorBarContext-Dmdcb1vr.js";import"./activeStyles-AdWc23uf.js";import"./SetGraphicalItem--iEs8k3Q.js";import"./getZIndexFromUnknown-DvdsQK-5.js";import"./useEffectiveDataKey-DmcEubSk.js";import"./useZoomAwareAnimation-CTs8iXaN.js";import"./omit-CmFCByTG.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BGdqpji8.js";import"./Curve-BbMiM8gc.js";import"./step-Cqfnifg7.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ZD71mj8R.js";import"./Dot-CHGhG36m.js";import"./Symbols-Ctjo-RcK.js";import"./symbol-CGY4fIb_.js";import"./getUniqPayload-C6rQCDWI.js";import"./uniqBy-CulC8N-M.js";import"./iteratee-B8sZ7Lhp.js";import"./Cross-ZhZylotk.js";import"./Sector-B5lSGjj-.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
