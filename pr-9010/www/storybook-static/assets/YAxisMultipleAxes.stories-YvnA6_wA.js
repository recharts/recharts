import{R as t}from"./iframe-CSijFwV3.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-7JbDs8sP.js";import{R as l}from"./zIndexSlice-Dw-7aQJV.js";import{C as x}from"./ComposedChart-BZ0ASlf2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-k9ieqqiH.js";import{L as a}from"./Line-DPEvrBN9.js";import{X as c}from"./XAxis-CHM91RyJ.js";import{T as g}from"./Tooltip-CBwHN62f.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-tis3psYp.js";import"./get-DkFe6FfX.js";import"./Label-JYxfgNKl.js";import"./Text-Aekqp0QS.js";import"./ZIndexLayer-BPGJn1pO.js";import"./index-BhyJh3s1.js";import"./index-Dbs69KU0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BDfKbzUs.js";import"./redux-toolkit.esm-Du81hOmP.js";import"./zoomAnimationRegistry-DPNbWwa9.js";import"./renderedTicksSlice-CIXDMRBi.js";import"./index-AkOdXOtE.js";import"./index-B-1k-TXL.js";import"./axisSelectors-3wJu5_mf.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bh1sABIM.js";import"./tags-1ets24TJ.js";import"./Layer-CVCk8XjY.js";import"./types-RsWW5nZc.js";import"./getTicks-BD3evxjE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-nejAiWbv.js";import"./index-CBV8dz36.js";import"./fillDefinitions-C4k5lcg5.js";import"./CartesianChart-Cy8AIt4g.js";import"./chartDataContext-Bp2CTJcs.js";import"./CategoricalChart-nnDLH4mW.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-IuV3p9JX.js";import"./Rectangle-Bn5ttyn-.js";import"./useAnimationId-DpeMZ_G-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dqvagd2a.js";import"./tooltipContext-Bjwbqmxn.js";import"./ErrorBarContext-DTzss2qQ.js";import"./activeRowSelectors-CUVY0YUc.js";import"./activeStyles-DQncVUeJ.js";import"./SetGraphicalItem-DzEyt2KM.js";import"./getZIndexFromUnknown-B11JUXh_.js";import"./useEffectiveDataKey-CX-CEsuD.js";import"./combineBarPosition-CoynLmB0.js";import"./Curve-DMF_6zyx.js";import"./step-DVOc2YFW.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Basf0CBe.js";import"./Dot-DxWPZ0Ck.js";import"./Symbols-mNbbYfQx.js";import"./symbol-D7FSjnae.js";import"./useIsDotOffScreen-DlLs3s-j.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-pKvJX3o0.js";import"./Sector-yqsArQdY.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
