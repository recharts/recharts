import{R as t}from"./iframe-DEGog6Sy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B_MoLsU1.js";import{R as l}from"./zIndexSlice-BZNesHFe.js";import{C as x}from"./ComposedChart-CRzQAw6w.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-0lugdMdH.js";import{L as a}from"./Line-CibqgY5f.js";import{X as c}from"./XAxis-DEEw2aip.js";import{T as g}from"./Tooltip-D933TyUf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ChWqVELY.js";import"./get-DkFe6FfX.js";import"./Label-BfBjz84R.js";import"./Text-737nv4RA.js";import"./ZIndexLayer-8MyzGMBM.js";import"./index-uphHZ_U5.js";import"./index-DuxwfOOd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BmGXggnm.js";import"./redux-toolkit.esm-Be1J_UOq.js";import"./axisSelectors-DSP5KzFc.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bk862-gQ.js";import"./tags-1ets24TJ.js";import"./Layer-YZgL1PQ9.js";import"./types-Cd2ftf34.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-MotRMQqI.js";import"./index-BukAoiK1.js";import"./index-Czy1idlt.js";import"./RechartsWrapper-DTYbUwup.js";import"./index-BAgYckhG.js";import"./fillDefinitions-Dt6wS0Y5.js";import"./CartesianChart-CWI-lp9e.js";import"./chartDataContext-Bzi1Edfp.js";import"./CategoricalChart-BO73n96D.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C2F8TMIn.js";import"./Rectangle-DypIp7pB.js";import"./useAnimationId-DKBReZBE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-2Nk5vnOI.js";import"./tooltipContext-lGwHXJzD.js";import"./ErrorBarContext-DsO-BB9L.js";import"./activeStyles-BTR3bmBv.js";import"./SetGraphicalItem-5R4GfY1z.js";import"./getZIndexFromUnknown-B5uvcp8r.js";import"./useEffectiveDataKey-BTBWDJNP.js";import"./getRadiusAndStrokeWidthFromDot-D0wK3f9z.js";import"./Curve-4aYIwpcs.js";import"./step-DFKql3Yj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CW6ibmjQ.js";import"./Dot-DXFradZq.js";import"./Symbols-8seA2ZHm.js";import"./symbol-BRfCX2-e.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DB1EV7hL.js";import"./Sector-BMnZIIag.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
