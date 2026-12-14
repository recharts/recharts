import{R as t}from"./iframe-BWdtJbf0.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CIS-qWGH.js";import{R as l}from"./zIndexSlice-B7Uh_EIc.js";import{C as x}from"./ComposedChart-DJZYB0z-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bx55a6LM.js";import{L as a}from"./Line-D7FobzKI.js";import{X as c}from"./XAxis-BtWUisAL.js";import{T as g}from"./Tooltip-BtbiL0ro.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DwTns6YD.js";import"./get-DkFe6FfX.js";import"./Label-CjdgoBcW.js";import"./Text-CKDLHote.js";import"./ZIndexLayer-vVjd5Ptq.js";import"./index-DYXoLPHN.js";import"./index-B66D_5or.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-IybXEZQC.js";import"./redux-toolkit.esm-sjOeN9is.js";import"./axisSelectors-uhIQ_39r.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BeFn1Grq.js";import"./tags-1ets24TJ.js";import"./Layer-C1t-S7A0.js";import"./types-wog1L1fg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Duypr1AS.js";import"./index-B09jsPts.js";import"./index-BMNF2pWm.js";import"./RechartsWrapper-cwasEPMt.js";import"./index-D2pEAzhN.js";import"./fillDefinitions-Cr71Dm32.js";import"./CartesianChart-DrLeWgue.js";import"./chartDataContext-N4UxNLTm.js";import"./CategoricalChart-Zx9hFTAE.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CHxcndBe.js";import"./Rectangle-CyiTewCK.js";import"./useAnimationId-BvZfdk81.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CFTyBRgx.js";import"./tooltipContext-C8ElSGDs.js";import"./ErrorBarContext-BcUJrbT2.js";import"./activeStyles-D_og-WYr.js";import"./SetGraphicalItem-CmKBPneD.js";import"./getZIndexFromUnknown-Bza36BkP.js";import"./useEffectiveDataKey-Dypqm_ZX.js";import"./getRadiusAndStrokeWidthFromDot-4D7sIGy3.js";import"./Curve-CE5VBBJA.js";import"./step-Cd4sha7f.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D78s5kNe.js";import"./Dot-BRq1e-cA.js";import"./Symbols-iUXvTv2R.js";import"./symbol-DfSfVohS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Jxuje2B2.js";import"./Sector-CdfrGB5s.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
