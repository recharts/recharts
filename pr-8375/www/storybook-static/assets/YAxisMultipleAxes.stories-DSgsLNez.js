import{R as t}from"./iframe-CQuaaQSv.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-wxb4Z8tl.js";import{R as l}from"./zIndexSlice-C5I-uEoH.js";import{C as x}from"./ComposedChart-DWVs4jV5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BrcA6pil.js";import{L as a}from"./Line-B5IsELgn.js";import{X as c}from"./XAxis-BuuOQkq9.js";import{T as g}from"./Tooltip-Cv1tn1r6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dprj5PkH.js";import"./get-cmkoey9f.js";import"./Label-C3fvmerU.js";import"./Text-C8B-NUiD.js";import"./ZIndexLayer-eVgYGXZX.js";import"./index-Bem2MteB.js";import"./index-Cwr4otIo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CGtyaYM2.js";import"./redux-toolkit.esm-pvC8BMuV.js";import"./axisSelectors-BJIIFl54.js";import"./diverging-BbHLbzU6.js";import"./CartesianAxis-D9yAbVjh.js";import"./Layer-GLRo6Owp.js";import"./types-owfhHpOI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-wbpwCAkG.js";import"./index-CzxOIivO.js";import"./index-DUk2H0h2.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Dwz3ECS1.js";import"./index-ShFesvcg.js";import"./fillDefinitions-DBX3Yw5f.js";import"./CartesianChart-DjBIsyA2.js";import"./chartDataContext-jpYIoNkJ.js";import"./CategoricalChart-DhRBBf0O.js";import"./dataEntryStyles-CCzpohsb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bfk_E7kq.js";import"./useAnimationId-CVfQoKGE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cy83hYLz.js";import"./tooltipContext-BH-6Bzpw.js";import"./ErrorBarContext-CfiGMsix.js";import"./activeStyles-Bu2Fpkow.js";import"./SetGraphicalItem-C7m07YTX.js";import"./getZIndexFromUnknown-NwO6KFBN.js";import"./useEffectiveDataKey-D3qaHpoL.js";import"./useZoomAwareAnimation-7qGZkiyF.js";import"./omit-BI3SKN8h.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CO3CkPcv.js";import"./Curve-DfIS4ImX.js";import"./step-FQ1TZDPI.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Buh4mopN.js";import"./Dot-DXg1Zydw.js";import"./Symbols-CIeAZCS1.js";import"./symbol-ML8ApK38.js";import"./getUniqPayload-6tx0w3D1.js";import"./uniqBy-eCW0OH5U.js";import"./iteratee-D0wbOwht.js";import"./Cross-CBSqdUah.js";import"./Sector-EJBKs7-e.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
