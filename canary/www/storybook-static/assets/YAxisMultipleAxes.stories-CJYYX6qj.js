import{R as t}from"./iframe-DCqZv1mD.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Dz_QcYJL.js";import{R as l}from"./zIndexSlice-BPWzJXJX.js";import{C as x}from"./ComposedChart-CWbEelkK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CDU3sqEd.js";import{L as a}from"./Line-C4prqDLR.js";import{X as c}from"./XAxis-D1dDev4d.js";import{T as g}from"./Tooltip-DM-h3MjZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw-HJkfr.js";import"./get-DkFe6FfX.js";import"./Label-CxDFKGX8.js";import"./Text-CWx3oqgm.js";import"./ZIndexLayer-Cd5_NVAu.js";import"./index-reVhAdyc.js";import"./index-BOGTtfKZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CpEVGqXV.js";import"./redux-toolkit.esm-CmZ0AFo5.js";import"./axisSelectors-DKexpeJ7.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DARtbG8i.js";import"./tags-1ets24TJ.js";import"./Layer-CV1i_0xO.js";import"./types-Co7EsoIu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BANnQDmg.js";import"./index-6R_yrG4V.js";import"./index-zWwYEWBT.js";import"./RechartsWrapper-BQNZxPYn.js";import"./index-CtZMxFN8.js";import"./fillDefinitions-BnjcrpeN.js";import"./CartesianChart-BUH98T-d.js";import"./chartDataContext-BeR8GONO.js";import"./CategoricalChart-DWgdSHRZ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B28XA2Pl.js";import"./Rectangle-B2ZAs4TF.js";import"./useAnimationId-5g03nuKF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BUHVyGDh.js";import"./tooltipContext-DZj_kKsV.js";import"./ErrorBarContext-DFd1DZv5.js";import"./activeStyles-C3Ys_DtN.js";import"./SetGraphicalItem-1aEDOQvH.js";import"./getZIndexFromUnknown-D0UN2TTh.js";import"./useEffectiveDataKey-Dfbbjg3P.js";import"./getRadiusAndStrokeWidthFromDot-CHg4B1bG.js";import"./Curve-DZOStwG4.js";import"./step-DYHKVKI8.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Coymzo1Z.js";import"./Dot-CTVFj-yc.js";import"./Symbols-qf58aiGA.js";import"./symbol-C7834vGa.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D-xIFbiH.js";import"./Sector-CNqu3tcw.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
