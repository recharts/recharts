import{R as t}from"./iframe-B3LSQdpQ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CLwwTueh.js";import{R as l}from"./zIndexSlice-CK00FNt_.js";import{C as x}from"./ComposedChart-BSb2XBCz.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C_jh_52g.js";import{L as a}from"./Line-Dn5jxcG3.js";import{X as c}from"./XAxis-CWy95tc1.js";import{T as g}from"./Tooltip-DV2SB7OK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dSUr9fDv.js";import"./get-DkFe6FfX.js";import"./Label-De9GLug1.js";import"./Text-BJTf-9vI.js";import"./ZIndexLayer-BkJGoYEE.js";import"./index-DL9ZzExH.js";import"./index-BVl9XFz5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJsdd9_1.js";import"./redux-toolkit.esm-Fp8_sSco.js";import"./axisSelectors-B20kRv58.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DtMdGMb8.js";import"./tags-1ets24TJ.js";import"./Layer-CJiz9fOk.js";import"./types-D-ZaPEur.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bu2khvFw.js";import"./index-DcTR9D5U.js";import"./index-BiUQOF8R.js";import"./RechartsWrapper-DtkpZqot.js";import"./index-DsFs3qvB.js";import"./fillDefinitions-BdMykd36.js";import"./CartesianChart-DiRudRrk.js";import"./chartDataContext-sf_rSMMK.js";import"./CategoricalChart-U6sFsHXS.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CNcvic2-.js";import"./Rectangle-C7QtiGbr.js";import"./useAnimationId-C7GtEVaV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CkiS4m_7.js";import"./tooltipContext-CYTWLhta.js";import"./ErrorBarContext-69BeR5xv.js";import"./activeStyles-CffjBx2s.js";import"./SetGraphicalItem-CUIy5IUX.js";import"./getZIndexFromUnknown-D92y9Oxz.js";import"./useEffectiveDataKey-D5ADmrQN.js";import"./getRadiusAndStrokeWidthFromDot-DLwB2XSh.js";import"./Curve-CQBXLcXg.js";import"./step-54LS-tX-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DQAL8kxY.js";import"./Dot-Du0mU9It.js";import"./Symbols-BT6ISPBJ.js";import"./symbol-Ccc2thfI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D6fXLH6D.js";import"./Sector-CZHysBOl.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
