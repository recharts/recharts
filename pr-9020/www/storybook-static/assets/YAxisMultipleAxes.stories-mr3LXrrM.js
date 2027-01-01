import{R as t}from"./iframe-C0yMigBV.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DUmta7Kh.js";import{R as l}from"./zIndexSlice-BO7ZVEXd.js";import{C as x}from"./ComposedChart-CR3lYvwb.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DakSOJ8i.js";import{L as a}from"./Line--ZGwjBo_.js";import{X as c}from"./XAxis-CczYDDd8.js";import{T as g}from"./Tooltip-CaNV8bqk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./Label-Dzw2Fp7O.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DB1Tj4fT.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./axisSelectors-CBiY5ctr.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-a0qjUF0R.js";import"./tags-1ets24TJ.js";import"./Layer-NczUQ-fz.js";import"./types-DIk0F3-3.js";import"./getTicks-C-NR4bmf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-lGGQadOF.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-G2dOB9i7.js";import"./Rectangle-wo31XGi0.js";import"./useAnimationId-IrRleIZK.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./tooltipContext-CuPmiURw.js";import"./ErrorBarContext-DdPjB6-U.js";import"./activeRowSelectors-DoVknjMh.js";import"./activeStyles-SmXfNkIc.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./getZIndexFromUnknown-Bg3ozSIA.js";import"./useEffectiveDataKey-C_DxsYVK.js";import"./combineBarPosition-B4ICTXGM.js";import"./Curve-DrxZ2CIC.js";import"./step-BW8u4Hag.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DpgCZzC2.js";import"./Dot-CveGX-_h.js";import"./Symbols-CBH5VDC9.js";import"./symbol-CDcg3-ve.js";import"./useIsDotOffScreen-Bi9d-87c.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-dZEeydGt.js";import"./Sector-DbSAFGHl.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
