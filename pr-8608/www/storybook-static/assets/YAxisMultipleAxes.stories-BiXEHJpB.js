import{R as t}from"./iframe-B-uF-wJx.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BtPoWC3U.js";import{R as l}from"./zIndexSlice-BEpRwGy4.js";import{C as x}from"./ComposedChart-CyGiR2dA.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CqYWPR3G.js";import{L as a}from"./Line-ButQSfv2.js";import{X as c}from"./XAxis-Cu_Xva_M.js";import{T as g}from"./Tooltip-DuPkbDJM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./Label-2MAp4-QO.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./axisSelectors-R98-G32A.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./Layer-gwH-5kN2.js";import"./types-BkQw3Fdx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./RechartsWrapper-DcXV51UA.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BjyICNiQ.js";import"./Rectangle-D8BZZpz4.js";import"./useAnimationId-0L3ZWOVW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D0d5oSyD.js";import"./tooltipContext-Bq64JspU.js";import"./ErrorBarContext-D6C8IQDU.js";import"./activeStyles-m18c-ocS.js";import"./SetGraphicalItem-R4NfKKel.js";import"./getZIndexFromUnknown-Cp8UaQ-L.js";import"./useEffectiveDataKey-B5oGExmp.js";import"./getRadiusAndStrokeWidthFromDot-mXuw_oE7.js";import"./Curve-3Sdhq4cl.js";import"./step-DtjYkQof.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DWKC8spC.js";import"./Dot-CQCjlsiE.js";import"./Symbols-Cxt4iHYR.js";import"./symbol-Bqs9bgPy.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTAU6-Ua.js";import"./Sector-zvFcZziI.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
