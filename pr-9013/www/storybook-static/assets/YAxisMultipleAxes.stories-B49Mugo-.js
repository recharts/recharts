import{R as t}from"./iframe-wyeCW37-.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-COhrE0nA.js";import{R as l}from"./zIndexSlice-Cy_hmm_g.js";import{C as x}from"./ComposedChart-NdIeoYlA.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B1JBhTuf.js";import{L as a}from"./Line-AcUY0Qzn.js";import{X as c}from"./XAxis-BaCIBWuf.js";import{T as g}from"./Tooltip-D7VuS8Kj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DL_EkvYk.js";import"./get-DkFe6FfX.js";import"./Label-DthcoK8y.js";import"./Text-Ch2CeeJ-.js";import"./ZIndexLayer-DOszyqQ5.js";import"./index-BeBZtTbz.js";import"./index-DqcukBAV.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CayyG03-.js";import"./redux-toolkit.esm-BtR1lWhE.js";import"./zoomAnimationRegistry-BcpR06QC.js";import"./renderedTicksSlice-bZ132K_A.js";import"./index-FiB27ht_.js";import"./index-CNX64Nzp.js";import"./axisSelectors-DjFwaGto.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DAI-U96m.js";import"./tags-1ets24TJ.js";import"./Layer-Cl0xt6wk.js";import"./types-BhX68EiU.js";import"./getTicks-829hyBfr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Bui2_24A.js";import"./index-0bgKAvgt.js";import"./fillDefinitions-B-vL0c32.js";import"./CartesianChart-BAX7ZQD9.js";import"./chartDataContext-F6EGdVaq.js";import"./CategoricalChart-B4oMoKcL.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CpXOlxtx.js";import"./Rectangle-0mH4qfXq.js";import"./useAnimationId-BUP979hT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CxAChotH.js";import"./tooltipContext-AZn4-fAd.js";import"./ErrorBarContext-BC17PUOb.js";import"./activeRowSelectors-C7oO_Hob.js";import"./activeStyles-DcfukKw3.js";import"./SetGraphicalItem-jt_aafCP.js";import"./getZIndexFromUnknown-DgUmpCSH.js";import"./useEffectiveDataKey-BKYWJRUs.js";import"./combineBarPosition-DlJPdYJt.js";import"./Curve-CXlc44lv.js";import"./step-BqlNI7gv.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dc9hF1oV.js";import"./Dot-CQ_2bOzH.js";import"./Symbols-RnRHEGpR.js";import"./symbol-BRgGqg6j.js";import"./useIsDotOffScreen-DHNPJSRw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C7k4ID8I.js";import"./Sector-DP_rSE5d.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
