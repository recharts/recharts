import{R as t}from"./iframe-DEAd6Wo0.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DvTqNpF4.js";import{R as l}from"./zIndexSlice-iGnUsY3n.js";import{C as x}from"./ComposedChart-DnQcXeHu.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BtSYAhPj.js";import{L as a}from"./Line-CZ1h6_xD.js";import{X as c}from"./XAxis-CfYq8CYP.js";import{T as g}from"./Tooltip-DW-fLzfd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bh43URPq.js";import"./get-DkFe6FfX.js";import"./Label-BRfSwrcN.js";import"./Text-DngY6D-s.js";import"./ZIndexLayer-CK233klo.js";import"./index-Css3OBNu.js";import"./index-C8kEbdwq.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Qmz63llJ.js";import"./redux-toolkit.esm-DeAMI53F.js";import"./zoomAnimationRegistry-CxsjsA1u.js";import"./renderedTicksSlice-Bgbc8ph4.js";import"./index-CxX-5FCd.js";import"./index-CchzHWMQ.js";import"./axisSelectors-B9WyKUgc.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BIU72Gvg.js";import"./tags-1ets24TJ.js";import"./Layer-B5HAtNGw.js";import"./types-DBkjAx3w.js";import"./getTicks-DRFDsWgw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BoWrl-ut.js";import"./index-D3mGVc_j.js";import"./fillDefinitions-BlRkNdT4.js";import"./CartesianChart-u2XNR6ec.js";import"./chartDataContext-DvHmwB0q.js";import"./CategoricalChart-CE_0Ki5z.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DfEIztSn.js";import"./Rectangle-DcJ-MexE.js";import"./useAnimationId-BZbYyIi0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-umPMuJoa.js";import"./tooltipContext-CLgV0ZMZ.js";import"./ErrorBarContext-DNblaVd1.js";import"./activeRowSelectors-CLobwyvQ.js";import"./activeStyles-DObGsjaI.js";import"./SetGraphicalItem-BLwI5QF_.js";import"./getZIndexFromUnknown-m4e814ux.js";import"./useEffectiveDataKey-2wuWXZNd.js";import"./combineBarPosition-EOzJj2Oh.js";import"./Curve-yhL_7-5h.js";import"./step-DHeIydRo.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C5grOXfx.js";import"./Dot-DKes4o0Y.js";import"./Symbols-BIHNAQFL.js";import"./symbol-CSW7pokn.js";import"./useIsDotOffScreen-Dh0-wa5F.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D7nYeFtl.js";import"./Sector-DAftiha1.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
