import{R as t}from"./iframe-DyBV2mI_.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Chcdw-Xp.js";import{R as l}from"./zIndexSlice-DLfQjP_w.js";import{C as x}from"./ComposedChart-CFxaXdpu.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-COQ5nAsH.js";import{L as a}from"./Line-BP-x7pZm.js";import{X as c}from"./XAxis-BbyLJeEy.js";import{T as g}from"./Tooltip-BKcl3Bar.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CDX6pAov.js";import"./get-cmkoey9f.js";import"./Label-62X-Fp1o.js";import"./Text-BS3g4wrc.js";import"./ZIndexLayer-1JmuSZOQ.js";import"./index-Dt6eFUPw.js";import"./index-BVPnsByl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DzNhBx7U.js";import"./redux-toolkit.esm-FB-WAGaG.js";import"./axisSelectors-BQ1z9j9P.js";import"./diverging-7JpMUGO3.js";import"./CartesianAxis-CBan6fv_.js";import"./Layer-Dx0NtBQ5.js";import"./types-Blkc_O9S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice--l3f3Bwo.js";import"./index-DRD6jef1.js";import"./index-dAAr4Ymw.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BIsW3x3q.js";import"./index-BaK4wFtT.js";import"./fillDefinitions-CW2CjTmB.js";import"./CartesianChart-BrnS5PnU.js";import"./chartDataContext-OhPEEELT.js";import"./CategoricalChart-CeOKTw1D.js";import"./dataEntryStyles-C6zY_ed5.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DiQddJAK.js";import"./useAnimationId-D4-u5QNn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPiHb3xD.js";import"./tooltipContext-CJ0AFRxE.js";import"./ErrorBarContext-B7O_0930.js";import"./activeStyles-DbxuyozD.js";import"./SetGraphicalItem-C7b2sY1B.js";import"./getZIndexFromUnknown-RbvuV5vQ.js";import"./useEffectiveDataKey-DcDuexdL.js";import"./useZoomAwareAnimation-dxsJOMhW.js";import"./omit-d06MGsjf.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CQIEDE22.js";import"./Curve-BIV2Q90l.js";import"./step-u6Vpgo-8.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CQ_D5W8Z.js";import"./Dot-MM1aCWz9.js";import"./Symbols-DzqTWIyH.js";import"./symbol-BdPgkXNH.js";import"./getUniqPayload-BVj7rgpd.js";import"./uniqBy-DjZs61Ks.js";import"./iteratee-BCJVgWEt.js";import"./Cross-BSNwyEJC.js";import"./Sector-DCx6d8uE.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
