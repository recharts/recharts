import{R as t}from"./iframe-BXcSzLAx.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-XjYeifD0.js";import{R as l}from"./zIndexSlice-KMNx82eO.js";import{C as x}from"./ComposedChart-iw1IMdZY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BetbxMPY.js";import{L as a}from"./Line-vN4nGT4x.js";import{X as c}from"./XAxis-S9ghhAcd.js";import{T as g}from"./Tooltip-CI53LGcI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./Label-47J30V5t.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./axisSelectors-CxZrvSMu.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-nW3g4Afv.js";import"./tags-1ets24TJ.js";import"./Layer-FnykxLRU.js";import"./types-vhLeJWxK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-D9_QSRIS.js";import"./index-M4MO1_k2.js";import"./RechartsWrapper-CMhpovKc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CwJNzHGc.js";import"./Rectangle-DFchH5gE.js";import"./useAnimationId-DbBbv8xg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DqR354C0.js";import"./tooltipContext-DIcFvs4B.js";import"./ErrorBarContext-C-lk9DRY.js";import"./activeStyles-DNpcMQ7V.js";import"./SetGraphicalItem-HrlZfT0o.js";import"./getZIndexFromUnknown-W84aca13.js";import"./useEffectiveDataKey-C8Z73Jpj.js";import"./getRadiusAndStrokeWidthFromDot-KtMlclUp.js";import"./Curve-CZ840USS.js";import"./step-CjClHh35.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CS_Dj85s.js";import"./Dot-lrlteoaH.js";import"./Symbols-mrTZezqZ.js";import"./symbol-BDAaJlsq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BGNvgvpu.js";import"./Sector-CA-7J7ny.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
