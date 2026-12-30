import{R as t}from"./iframe-BS2xPZAd.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D0gf0i6c.js";import{R as l}from"./zIndexSlice-1iJAenVc.js";import{C as x}from"./ComposedChart-BixBO5C9.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CDhkBiAs.js";import{L as a}from"./Line-79Ee9xUe.js";import{X as c}from"./XAxis-DgfbMA2w.js";import{T as g}from"./Tooltip-CvIWRDv1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdOMSJ0m.js";import"./get-DkFe6FfX.js";import"./Label-UrFlOWr3.js";import"./Text-D60c4nHR.js";import"./ZIndexLayer-Bc9hRtBv.js";import"./index-CQO33So0.js";import"./index-tHDsWRb5.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DsXZFJ4C.js";import"./redux-toolkit.esm-C2Vurz1g.js";import"./zoomAnimationRegistry-Bv-f4fJr.js";import"./renderedTicksSlice-U3ny0jsf.js";import"./index-C0f96lGl.js";import"./index-DK_Q4Hw2.js";import"./axisSelectors-DVh4OuFv.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-jPu4gPbD.js";import"./tags-1ets24TJ.js";import"./Layer-cwwM15BN.js";import"./types-1vaV77eC.js";import"./getTicks-B-oyfCei.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-B-1nyQOu.js";import"./index-DkdpiFMR.js";import"./fillDefinitions-C9sHCual.js";import"./CartesianChart-D1B5SC_g.js";import"./chartDataContext-Cu93LmI0.js";import"./CategoricalChart-DFSxJ1Dd.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DEC-l41q.js";import"./Rectangle-DkOiXVk3.js";import"./useAnimationId-C4DTpbeN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-rkUyg4_w.js";import"./tooltipContext-CXWIKT2S.js";import"./ErrorBarContext-DEY-esoP.js";import"./activeRowSelectors-Dsx0O6kY.js";import"./activeStyles-GDi7fFNA.js";import"./SetGraphicalItem-E6PJoDI6.js";import"./getZIndexFromUnknown-Du1bXBGV.js";import"./useEffectiveDataKey-C8TCUWBJ.js";import"./Curve-Dfm4uTFB.js";import"./step-DRyAJtYv.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C_0OMKQO.js";import"./Dot-DCGVKtLC.js";import"./Symbols-DpSkTYQH.js";import"./symbol-BsFfYA3y.js";import"./useIsDotOffScreen-B8aHeqLt.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BZLw1Tgo.js";import"./Sector-D9xRBkWB.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
