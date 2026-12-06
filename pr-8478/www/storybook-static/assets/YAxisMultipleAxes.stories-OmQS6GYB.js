import{R as t}from"./iframe-DrcbmmTE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-5_rSTIbf.js";import{R as l}from"./zIndexSlice-C4kRHFcQ.js";import{C as x}from"./ComposedChart-DLBw4Pyi.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CvXRtNPv.js";import{L as a}from"./Line-DJu_R2wa.js";import{X as c}from"./XAxis-CpmgTk3e.js";import{T as g}from"./Tooltip-Ds11avHC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Q0u-Ht.js";import"./get-cmkoey9f.js";import"./Label-DSDvQFpU.js";import"./Text-Co_Op4vO.js";import"./ZIndexLayer-L6-zwPBi.js";import"./index-B8ocX0Wf.js";import"./index-Goh0PaS4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BqvmbRvk.js";import"./redux-toolkit.esm-BCFP0bhf.js";import"./axisSelectors-BLw8Datj.js";import"./diverging-BTVZPC3r.js";import"./CartesianAxis-Dzxmk6rQ.js";import"./Layer-BIJsBAse.js";import"./types-fx08zSWR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bnr3CHR6.js";import"./index-Ti_jeQTa.js";import"./index-D36iL68d.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DH4O18rG.js";import"./index-D-h4gSdr.js";import"./fillDefinitions-BZdRTsNK.js";import"./CartesianChart-B4lCh_oA.js";import"./chartDataContext-BHgbNbYK.js";import"./CategoricalChart-Ck_2Qlg9.js";import"./dataEntryStyles-CBj08ON9.js";import"./Rectangle-BSwYebsg.js";import"./useAnimationId-_1KK6CaT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BC6MgN-Y.js";import"./tooltipContext-BGnpIRoy.js";import"./ErrorBarContext-Cf0wYsiW.js";import"./activeStyles-DYMCMEAV.js";import"./SetGraphicalItem-D7h4Jr8f.js";import"./getZIndexFromUnknown-B38Z8IH3.js";import"./useEffectiveDataKey-BBIokee7.js";import"./useZoomAwareAnimation-2yGQc4MY.js";import"./omit-BnerKwB_.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CDNdSo69.js";import"./Curve-GNVEwwDt.js";import"./step-bj-CW8ky.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DRz1HYLR.js";import"./Dot-Bsyh-wK_.js";import"./Symbols-bYHIcoW5.js";import"./symbol-D__c1r_d.js";import"./getUniqPayload-CmrYc0kg.js";import"./uniqBy-C1igHVfV.js";import"./iteratee-Ky8xTyXb.js";import"./Cross-AEQoBDsM.js";import"./Sector-BWoVc9IM.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
