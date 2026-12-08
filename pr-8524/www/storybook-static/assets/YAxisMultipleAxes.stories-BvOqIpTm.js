import{R as t}from"./iframe-ieYBWTn6.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-JC0oKklN.js";import{R as l}from"./zIndexSlice-pqhXpRLi.js";import{C as x}from"./ComposedChart-BTbKSRWG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B0tNdRF_.js";import{L as a}from"./Line-CVeovP5l.js";import{X as c}from"./XAxis-DDZAAiAX.js";import{T as g}from"./Tooltip-BqfY46AU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./get-DleaNqK5.js";import"./Label-CaXWeTAD.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DutgliCu.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./axisSelectors-8_m_deUC.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CFOhqtP9.js";import"./Layer-D314bt9I.js";import"./types-BbIMOpzU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-DbX1ILWm.js";import"./index-hiAskVMN.js";import"./fillDefinitions-B0Rbvc-a.js";import"./CartesianChart-DPlMYqeS.js";import"./chartDataContext-6dY60kkl.js";import"./CategoricalChart-D_oCqT60.js";import"./dataEntryStyles-Dx0xFJWQ.js";import"./Rectangle-DLdCQozY.js";import"./useAnimationId-StBRDMOK.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DLAsND50.js";import"./tooltipContext-DYM1d8Qk.js";import"./ErrorBarContext-Cd0fniwX.js";import"./activeStyles-CT3cOusV.js";import"./SetGraphicalItem-CEn_gzGV.js";import"./getZIndexFromUnknown-x4TiKE-l.js";import"./useEffectiveDataKey-B9nV70rL.js";import"./useZoomAwareAnimation-CePj-01b.js";import"./omit-1Szeojq0.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-DXka_Cwe.js";import"./Curve-B5D59iUy.js";import"./step-D7BnBMK1.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CzfFGlPJ.js";import"./Dot-C04efP18.js";import"./Symbols-CnQNREmm.js";import"./symbol-tp9ePVaP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-TzAlvn0s.js";import"./Sector-C3SJEkP6.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
