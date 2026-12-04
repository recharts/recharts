import{R as t}from"./iframe-_vWdhhdZ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CJSP005x.js";import{R as l}from"./zIndexSlice-vISoB9ZV.js";import{C as x}from"./ComposedChart-2muO0P-P.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DEB_QR_b.js";import{L as a}from"./Line-Bv_tZMn8.js";import{X as c}from"./XAxis-Cm66gSiz.js";import{T as g}from"./Tooltip-QoZKboBp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMSFLxT2.js";import"./get-cmkoey9f.js";import"./Label-CHa8f8_1.js";import"./Text-DPHt1UX_.js";import"./ZIndexLayer-DhrYxn8U.js";import"./index-D92F-wkQ.js";import"./index-Cs4a8RzT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-drBpGFwH.js";import"./redux-toolkit.esm-Du94eVF-.js";import"./axisSelectors-CUI3lld9.js";import"./diverging-UjbocUkm.js";import"./CartesianAxis-CisFfu4Z.js";import"./Layer-DETHE3SN.js";import"./types-BCLHk2vN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CyYueLvO.js";import"./index-FzRPuqlk.js";import"./index-C3tR4S-D.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BI0sLHyp.js";import"./index-D_xtcR2G.js";import"./fillDefinitions-DUYiNao8.js";import"./CartesianChart-CYXfaR9O.js";import"./chartDataContext-CNASIaEl.js";import"./CategoricalChart-B4Za4N1a.js";import"./dataEntryStyles-BnNcd44N.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cauei_9Q.js";import"./useAnimationId-Cy6WiX1q.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D6YqI1hu.js";import"./tooltipContext-DYa4iNdi.js";import"./ErrorBarContext-BI_Aq_zU.js";import"./activeStyles-Bmls3-gp.js";import"./SetGraphicalItem-BKYY-V5R.js";import"./getZIndexFromUnknown-Dj_aBxuX.js";import"./useEffectiveDataKey-BGBhUfOg.js";import"./useZoomAwareAnimation-CMfnXQsI.js";import"./omit-BrwCGekr.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DYemPX_N.js";import"./Curve-D6RkvBfz.js";import"./step-AIEaS2vG.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D3UE0mDT.js";import"./Dot-CmUF4xz3.js";import"./Symbols-B2i8O9BB.js";import"./symbol-C4K4dYwS.js";import"./getUniqPayload-DzsWkMvn.js";import"./uniqBy-CCMksIdQ.js";import"./iteratee-B0kBV2mW.js";import"./Cross-DCUWLtsE.js";import"./Sector-ClyekILA.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
