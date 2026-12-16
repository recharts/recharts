import{R as t}from"./iframe-CMgWuG5o.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CkFKIZZp.js";import{R as l}from"./zIndexSlice-DPV77uGV.js";import{C as x}from"./ComposedChart-DfMIWfXV.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BA8ATAz-.js";import{L as a}from"./Line-xePeJQk8.js";import{X as c}from"./XAxis-jMcaALF_.js";import{T as g}from"./Tooltip-DzztIVzo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B1w2pSNC.js";import"./get-DkFe6FfX.js";import"./Label-CWaUQSWw.js";import"./Text-8p0yBSah.js";import"./ZIndexLayer-Bd4ZLqKb.js";import"./index-umjJUOKA.js";import"./index-H1liPWUn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CUM6vVkz.js";import"./redux-toolkit.esm-CROfrdH2.js";import"./axisSelectors-CxEkDYUk.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B8_aERd0.js";import"./tags-1ets24TJ.js";import"./Layer-DFSmJ7gE.js";import"./types-BEG6rAjA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-COfNDnVj.js";import"./index-BF23ZtNP.js";import"./index-Ctf-h0uP.js";import"./RechartsWrapper-D6nUhMKf.js";import"./index-D89kGAbZ.js";import"./fillDefinitions-KNt11l42.js";import"./CartesianChart-BzvurQRP.js";import"./chartDataContext-BHkOk9-2.js";import"./CategoricalChart-D4tEdBfQ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D_M9v0WP.js";import"./Rectangle-CRDpR6Sg.js";import"./useAnimationId-AsQTRg6n.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRIiC2F6.js";import"./tooltipContext-DNSsx0fq.js";import"./ErrorBarContext-ZL4zOdfp.js";import"./activeStyles-DnYskYKf.js";import"./SetGraphicalItem-DfXB_crh.js";import"./getZIndexFromUnknown-Do-U4lzX.js";import"./useEffectiveDataKey-DlOdJhIo.js";import"./getRadiusAndStrokeWidthFromDot-Cb6TOGel.js";import"./Curve-CPXFvmcu.js";import"./step-BgrDou5W.js";import"./path-BBMZd4YL.js";import"./ActivePoints-kUdoE4xR.js";import"./Dot-B0RqxzM6.js";import"./Symbols-CFI3BHgp.js";import"./symbol-CVTclEEu.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DnlXABMw.js";import"./Sector-K2nzFYVb.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
