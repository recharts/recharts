import{R as t}from"./iframe-DPZ7261C.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CKS82LtM.js";import{R as l}from"./zIndexSlice-ClFFxSep.js";import{C as x}from"./ComposedChart-DuBLGpjy.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cfe_ZA8O.js";import{L as a}from"./Line-CimQw_Oe.js";import{X as c}from"./XAxis-5hOOxY2A.js";import{T as g}from"./Tooltip-Co7oQCvT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./Label-BatKWQrk.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./axisSelectors-BQFU3JT-.js";import"./diverging-WUUfLezB.js";import"./CartesianAxis-r5rq4IJl.js";import"./Layer-CXWtDzVy.js";import"./types-D3v6C0vl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-GE5QqDRN.js";import"./index-BisMcsd8.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-IMUyoUwK.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DEOOroUZ.js";import"./useAnimationId-CQOQthIh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./tooltipContext-AM3X0Zom.js";import"./ErrorBarContext-BtmpYc33.js";import"./activeStyles-Cn-22yhV.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./getZIndexFromUnknown-9WNAY1GR.js";import"./useEffectiveDataKey-BDd8J9w0.js";import"./omit-AOB8q0Hb.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-w9Tv3oRj.js";import"./Curve-B1-h177o.js";import"./step-jECMUAh0.js";import"./path-BBMZd4YL.js";import"./ActivePoints-COg1rymg.js";import"./Dot-DrclzESb.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./getUniqPayload-m4tQddR4.js";import"./uniqBy-CcTGGd3v.js";import"./iteratee-BVkydvKX.js";import"./Cross-BF_sQOME.js";import"./Sector-B6rSQp6w.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
