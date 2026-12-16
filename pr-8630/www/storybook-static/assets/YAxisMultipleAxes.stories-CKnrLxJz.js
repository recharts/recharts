import{R as t}from"./iframe-1e11vV5p.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-xkatJP-4.js";import{R as l}from"./zIndexSlice-rFvo2E1D.js";import{C as x}from"./ComposedChart-B6CJQpa0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BYJbZQIU.js";import{L as a}from"./Line-Bd9WAw_v.js";import{X as c}from"./XAxis-CkgvADIq.js";import{T as g}from"./Tooltip-CSSMcn61.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DI_R2EkP.js";import"./get-DkFe6FfX.js";import"./Label-GtNzAOhP.js";import"./Text-EI2abP9K.js";import"./ZIndexLayer-B4AtOBlt.js";import"./index-DNu5yY4L.js";import"./index-BYhYZVEo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ii9KxPFT.js";import"./redux-toolkit.esm-DEUH5P5M.js";import"./axisSelectors-DDN7KbDW.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CD2QUa3X.js";import"./tags-1ets24TJ.js";import"./Layer-BuT6GNDu.js";import"./types-C8rFaOri.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BPP43T8m.js";import"./index-C0DASCQo.js";import"./index-1wzRIb0H.js";import"./RechartsWrapper-5jzDtKuj.js";import"./index-C2kbPmuE.js";import"./fillDefinitions-Blt02Q5D.js";import"./CartesianChart-9NFy5oYC.js";import"./chartDataContext-_YAR3VwK.js";import"./CategoricalChart-CkjIT04H.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Co2BEJkW.js";import"./Rectangle-KhVNXcDJ.js";import"./useAnimationId-BM3_wscp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-1mHfaY4z.js";import"./tooltipContext-D6_sylnZ.js";import"./ErrorBarContext-D43sYYVK.js";import"./activeStyles-DTkgPncn.js";import"./SetGraphicalItem-DAv6DhE2.js";import"./getZIndexFromUnknown-DOWdGEA3.js";import"./useEffectiveDataKey-DDOGJ3QC.js";import"./getRadiusAndStrokeWidthFromDot-JvCU-VcN.js";import"./Curve-FfxLL7BE.js";import"./step-wUaPeTjL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DltCAZGo.js";import"./Dot-DVtiPxgY.js";import"./Symbols-BaZe2wAK.js";import"./symbol-Bfx3ZmSU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BatkSkvb.js";import"./Sector-D_oFB2bN.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
