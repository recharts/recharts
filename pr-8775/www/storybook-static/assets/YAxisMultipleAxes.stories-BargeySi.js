import{R as t}from"./iframe-BMaSlBqH.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Cv6spYNK.js";import{R as l}from"./zIndexSlice-BdJPpV6C.js";import{C as x}from"./ComposedChart-CuwSUnc4.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bxay6XZE.js";import{L as a}from"./Line-CXAhfEYz.js";import{X as c}from"./XAxis-DrV0iSUP.js";import{T as g}from"./Tooltip-DOU2WU7w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cvtg2fCr.js";import"./get-DkFe6FfX.js";import"./Label-PRyCiySd.js";import"./Text-BTdnCmSc.js";import"./ZIndexLayer-BUNvczRu.js";import"./index-CGLaPiLS.js";import"./index-BuFYIQOa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DpMj2chk.js";import"./redux-toolkit.esm-gGxiL5QF.js";import"./axisSelectors-7glOAHh5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-EXg5IQ_s.js";import"./tags-1ets24TJ.js";import"./Layer-DPU6ij2L.js";import"./types-BSkTEAQV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Fivsf8I7.js";import"./index-k9EFS2Xn.js";import"./index-CRI1b6ef.js";import"./RechartsWrapper-DZinUeEs.js";import"./index-BV0zvuB0.js";import"./fillDefinitions-DuJjL5LP.js";import"./CartesianChart-DSByHnr1.js";import"./chartDataContext-BfSwShES.js";import"./CategoricalChart-CAwl6btJ.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Ds7DtD-N.js";import"./Rectangle-Bz9PjttX.js";import"./useAnimationId-BNeCv6Sp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D4ArpX6b.js";import"./tooltipContext-DpTZtpeE.js";import"./ErrorBarContext-D9_P9ZX_.js";import"./activeRowSelectors-BfDCbJ6V.js";import"./activeStyles-hAU8Qw_o.js";import"./SetGraphicalItem-CKRZG9fB.js";import"./getZIndexFromUnknown-Ct_S2Ex2.js";import"./useEffectiveDataKey-DQ9vzGsM.js";import"./zoomAnimationRegistry-1rAjWHZq.js";import"./Curve-B-dDPssG.js";import"./step-DSstawU8.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DVydBgTT.js";import"./Dot-CTJjDk8P.js";import"./Symbols-BtEKL0aV.js";import"./symbol-DxJVzLq_.js";import"./useIsDotOffScreen-C-41E0pb.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DjZH-0k2.js";import"./Sector-BTtLZN5m.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
