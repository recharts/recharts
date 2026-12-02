import{R as t}from"./iframe-cfXf34DH.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CTLk6JV3.js";import{R as l}from"./zIndexSlice-B2K6Az4H.js";import{C as x}from"./ComposedChart-BRMXiBoc.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-gbqPvihP.js";import{L as a}from"./Line-z_ioQVXr.js";import{X as c}from"./XAxis-yQNuzLC_.js";import{T as g}from"./Tooltip-BYiCTjoa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmNN-JDB.js";import"./get-cmkoey9f.js";import"./Label-D3XCo9Qu.js";import"./Text-C-r00mcG.js";import"./ZIndexLayer-D6DtRyp7.js";import"./index-Cet5XJi0.js";import"./index-DJWpyWfD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Ij2nHsLp.js";import"./redux-toolkit.esm-B5MMgn46.js";import"./axisSelectors-DwTGNerh.js";import"./diverging-4eRiPiZm.js";import"./CartesianAxis-BPjNG-PL.js";import"./Layer-W8iqyjF8.js";import"./types-BevJxTxm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-xLWAMBBT.js";import"./index-CnUGVncs.js";import"./index-BtdtwX8E.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CgsKdOqN.js";import"./index-cHOTRa71.js";import"./fillDefinitions-CzSjeYJU.js";import"./CartesianChart-CoPowIr0.js";import"./chartDataContext-CRhsaI1Q.js";import"./CategoricalChart-B7JtOdWb.js";import"./dataEntryStyles-B0XxBCef.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-PqjcKZxR.js";import"./useAnimationId-CX5rWjHS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xzQkNYpt.js";import"./tooltipContext-fD27sUO-.js";import"./ErrorBarContext-C7Fny18E.js";import"./activeStyles-79tXKRH6.js";import"./SetGraphicalItem-Dv8AzFS7.js";import"./getZIndexFromUnknown-C-Q1qkQ4.js";import"./useEffectiveDataKey-BOH1ZbzN.js";import"./useZoomAwareAnimation-c4lzS-p7.js";import"./omit-D9v_i3Jt.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-n_Vd0pWb.js";import"./Curve-DsVP91V9.js";import"./step-DR8npLlW.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BoeZlKYu.js";import"./Dot-By_heylg.js";import"./Symbols-89AZcgqL.js";import"./symbol-BhTYskvZ.js";import"./getUniqPayload-jlB6OyfI.js";import"./uniqBy-DDcNupk3.js";import"./iteratee-Bk8kqBBy.js";import"./Cross-CBZIPI-A.js";import"./Sector-CdjTvvDn.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
