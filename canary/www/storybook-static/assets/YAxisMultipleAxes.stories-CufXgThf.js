import{R as t}from"./iframe-DCVTFYX_.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CkUSjgth.js";import{R as l}from"./zIndexSlice-BGW7ELz4.js";import{C as x}from"./ComposedChart-BW9Nz9rN.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-lcuWhJeQ.js";import{L as a}from"./Line-DCPikoj0.js";import{X as c}from"./XAxis-B0Hs5FVf.js";import{T as g}from"./Tooltip-eGU9dfwO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4YZDvsh.js";import"./get-DkFe6FfX.js";import"./Label-DycR5tST.js";import"./Text-DU35r4FW.js";import"./ZIndexLayer-Cwvl0H9i.js";import"./index-CydQ8SA1.js";import"./index-DDM0-uz0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DHy8mAKM.js";import"./redux-toolkit.esm-GaI_7wGt.js";import"./axisSelectors-DQdNc5Ep.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DSv7ghDs.js";import"./tags-1ets24TJ.js";import"./Layer-Cq90MSfn.js";import"./types-ftZUL_0K.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtoriLfj.js";import"./index-D5MxPDZI.js";import"./index-IM1f3JEB.js";import"./RechartsWrapper-DKWj7cOh.js";import"./index-CFPSPo6u.js";import"./fillDefinitions-D6ib6rmC.js";import"./CartesianChart-RtP0XheY.js";import"./chartDataContext-zOl_1KDK.js";import"./CategoricalChart-GGy14c_q.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-T_ECBS90.js";import"./Rectangle-h9Al9Ljj.js";import"./useAnimationId-CWHETSvI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DQLLwCB9.js";import"./tooltipContext-CQ2ioCdC.js";import"./ErrorBarContext-ChMiWx1U.js";import"./activeStyles-M_G675d7.js";import"./SetGraphicalItem-CRWy_iHk.js";import"./getZIndexFromUnknown-ax7cvV3X.js";import"./useEffectiveDataKey-arRSMm60.js";import"./useIsDotOffScreen-tw1hn-rH.js";import"./Curve-CfY04pZ3.js";import"./step-DzdGxhCs.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CsIqMRXe.js";import"./Dot-DIgE5-7w.js";import"./Symbols-DI6aMleZ.js";import"./symbol-JfJ10Ek7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dulkfulo.js";import"./Sector-DYjwL6PQ.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
