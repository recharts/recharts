import{R as t}from"./iframe-Rj1JtEmh.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BPM5clmt.js";import{R as l}from"./zIndexSlice-ceCWHOp9.js";import{C as x}from"./ComposedChart-DU2NyNHH.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BR3rKlKj.js";import{L as a}from"./Line-0pmcYTRJ.js";import{X as c}from"./XAxis-C6WOXkh0.js";import{T as g}from"./Tooltip-Da_XzMVt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./Label-DbttauHL.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DCdckXKh.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./axisSelectors-BtmZ5kQy.js";import"./diverging-BS9Da6Co.js";import"./CartesianAxis-CHtTquIu.js";import"./Layer-BzsXRM-X.js";import"./types-FRrvCNoX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-qkW0YLbB.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./dataEntryStyles-CkvOOdG_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DaJ8Y9JF.js";import"./useAnimationId-R-Dec-Xv.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./tooltipContext-BQFTA3bu.js";import"./ErrorBarContext-CC0kAHVZ.js";import"./activeStyles-DJG13_cb.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./getZIndexFromUnknown-DL7HzmTp.js";import"./useEffectiveDataKey-DOiqxcZY.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./omit-D0uJq9JS.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-C-OL9Arh.js";import"./Curve-NKaU1si9.js";import"./step-BDcFsEei.js";import"./path-BBMZd4YL.js";import"./ActivePoints-GhmLTZZG.js";import"./Dot-C3KfIWml.js";import"./Symbols-BJMzmucG.js";import"./symbol-Tm5qnoWs.js";import"./getUniqPayload-CuyslrrH.js";import"./uniqBy-OCBhpgmW.js";import"./iteratee-BiCypTx6.js";import"./Cross-DBhZyptm.js";import"./Sector-BgwfZfbs.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
