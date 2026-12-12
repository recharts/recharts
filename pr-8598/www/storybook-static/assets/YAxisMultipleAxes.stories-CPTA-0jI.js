import{R as t}from"./iframe-DuAyNm1K.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-GPUYRCsh.js";import{R as l}from"./zIndexSlice-CP3MoM8z.js";import{C as x}from"./ComposedChart-DlOWasSJ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DRZALs-L.js";import{L as a}from"./Line-DDZxqU0L.js";import{X as c}from"./XAxis-kMitdb1l.js";import{T as g}from"./Tooltip-C9DfUuAu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bue2f2x6.js";import"./get-DkFe6FfX.js";import"./Label-BG0sEBzK.js";import"./Text-B81yGJgP.js";import"./ZIndexLayer-opH3zh86.js";import"./index-Bfzqe5_n.js";import"./index-CjyYuz9O.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-JJSreeeT.js";import"./redux-toolkit.esm-CbSrJKB6.js";import"./axisSelectors-DHwWGFIi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B6BKAtZn.js";import"./tags-1ets24TJ.js";import"./Layer-BUidkAQR.js";import"./types-iLWepYkm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DmniwXw5.js";import"./index-BbstxesM.js";import"./index-DD3dXyjw.js";import"./RechartsWrapper-Zuxoc6d3.js";import"./index-DRUKo1Q8.js";import"./fillDefinitions-C26FTl7v.js";import"./CartesianChart-DDrZ6voJ.js";import"./chartDataContext-DlQfdss8.js";import"./CategoricalChart-ZWKITlFJ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DRuUEw6j.js";import"./Rectangle-BPrqH6L6.js";import"./useAnimationId-Bf4GC6Sw.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D8CR-iv2.js";import"./tooltipContext-Bzm5-39q.js";import"./ErrorBarContext-Ca_vrW_J.js";import"./activeStyles-oWhuhsAj.js";import"./SetGraphicalItem-DFvWloCj.js";import"./getZIndexFromUnknown-UJWaDKB0.js";import"./useEffectiveDataKey-Bl2BtARS.js";import"./getRadiusAndStrokeWidthFromDot-BsyvVc7D.js";import"./Curve-Cd7w8_kJ.js";import"./step-J-OG9z_U.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CpJ5IqZ5.js";import"./Dot-Qe1qTRcr.js";import"./Symbols-Cps6XVdX.js";import"./symbol-CqlaZ00T.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CXc9OhYT.js";import"./Sector-CFVRkI_O.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
