import{R as t}from"./iframe-BYw1vQXE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Bh1-84hh.js";import{R as l}from"./zIndexSlice-BiuY3UCH.js";import{C as x}from"./ComposedChart-CKipoRNP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CxBlN_sZ.js";import{L as a}from"./Line-CGtS-KQK.js";import{X as c}from"./XAxis-DvaNBfvP.js";import{T as g}from"./Tooltip-BLw4o4nO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./Label-CaQT8rnQ.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./axisSelectors-YWnrHoUe.js";import"./diverging-CwzVd2il.js";import"./CartesianAxis-CeaxSTqW.js";import"./Layer-CYxANzaP.js";import"./types--0kwafPt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CBQAwB35.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./dataEntryStyles-CuFbejt8.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-bm7EZpPL.js";import"./useAnimationId-Bx_BE1g1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./tooltipContext-DjJeY_WD.js";import"./ErrorBarContext-iBXzlKYg.js";import"./activeStyles-COisyOAW.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./getZIndexFromUnknown-CpBGCTPm.js";import"./useEffectiveDataKey-peqDNkXf.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./omit-CVnogmmg.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BQ0YjJ5K.js";import"./Curve-BSF928yP.js";import"./step-BISYuuTh.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CGChLvTM.js";import"./Dot-CI2LWbl8.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./getUniqPayload-CIteND0-.js";import"./uniqBy-DcQps1l7.js";import"./iteratee-ODMOedLN.js";import"./Cross-B9ab-baO.js";import"./Sector-BRzYESet.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
