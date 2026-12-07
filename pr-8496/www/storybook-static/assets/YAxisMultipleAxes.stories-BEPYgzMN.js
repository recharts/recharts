import{R as t}from"./iframe-CNrhsO2T.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DP4ta60F.js";import{R as l}from"./zIndexSlice-D9alHz-i.js";import{C as x}from"./ComposedChart-BgsD6GDd.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C-zXomxD.js";import{L as a}from"./Line-TJQXhzst.js";import{X as c}from"./XAxis-C7_mXuC0.js";import{T as g}from"./Tooltip-5CK8s1Of.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DkRACRiV.js";import"./get-cmkoey9f.js";import"./Label-BSEreKQU.js";import"./Text-DlGwU-br.js";import"./ZIndexLayer-BFXI4C0l.js";import"./index-Sp6KAnsm.js";import"./index-EG9LbxHx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B12R_Uc-.js";import"./redux-toolkit.esm-jqwNFPNw.js";import"./axisSelectors-DI4eA2Ot.js";import"./diverging-CntMDjt9.js";import"./CartesianAxis-BvOVUgw2.js";import"./Layer-CsoxoaJs.js";import"./types-DMhm0X2H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DvRmAOkW.js";import"./index-D0rytVzf.js";import"./index-CNzijC94.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-ClkWiEmB.js";import"./index-Dbp3ZrDh.js";import"./fillDefinitions-_XIEt2CN.js";import"./CartesianChart-itH3bahS.js";import"./chartDataContext-C41Uu4Kb.js";import"./CategoricalChart-DdKjBIHk.js";import"./dataEntryStyles-jm3RV3pE.js";import"./Rectangle-DVv2kRDe.js";import"./useAnimationId-CcY7vPNp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CThu-h82.js";import"./tooltipContext-vizN6ikz.js";import"./ErrorBarContext-D-dxmawj.js";import"./activeStyles-Bp-h9qPG.js";import"./SetGraphicalItem-BFHC0F5T.js";import"./getZIndexFromUnknown-GstQrNpR.js";import"./useEffectiveDataKey-9xHBCpMc.js";import"./useZoomAwareAnimation-DE6jPKHF.js";import"./omit-DGjDixkW.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-2RPsx84-.js";import"./Curve-BPzHhOMf.js";import"./step-COyYUWLk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BzcTa25D.js";import"./Dot-CSCMSd6s.js";import"./Symbols-CohMCYZS.js";import"./symbol-Cd9_TCBB.js";import"./getUniqPayload-BcUIpd47.js";import"./uniqBy-BLjtB2Mp.js";import"./iteratee-DTYttQM2.js";import"./Cross-anKN4IMK.js";import"./Sector-BB0BE-4s.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
