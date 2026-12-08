import{R as t}from"./iframe-BlHu0135.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BIr4mGJg.js";import{R as l}from"./zIndexSlice-Ba7c4Jns.js";import{C as x}from"./ComposedChart-CQwy0_uY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-PvwVxQAd.js";import{L as a}from"./Line-CwEmGhsH.js";import{X as c}from"./XAxis-CtgRa_N1.js";import{T as g}from"./Tooltip-BWlFUVtp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BcSnRbuN.js";import"./get-cmkoey9f.js";import"./Label-CsKC_4BR.js";import"./Text-Bn1JWf1L.js";import"./ZIndexLayer-BlmC74IV.js";import"./index-B_EQXDUV.js";import"./index-D2_ZpcBo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DLbI0tRJ.js";import"./redux-toolkit.esm-Cd4WipSG.js";import"./axisSelectors-BiwRCxwi.js";import"./diverging-BwuF3ZRU.js";import"./CartesianAxis-0lBN6yqE.js";import"./Layer-DWT2iXSu.js";import"./types-CyQvDS7-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-3HoBmwSM.js";import"./index-xsBDTeCC.js";import"./index-CvqWRl12.js";import"./RechartsWrapper-DGBuxDy9.js";import"./index-CpLZTgc0.js";import"./fillDefinitions-WuD73wxd.js";import"./CartesianChart-QrXcP8to.js";import"./chartDataContext-BYvMVvdd.js";import"./CategoricalChart-Cj92lbCL.js";import"./dataEntryStyles-C6m59olP.js";import"./Rectangle-HlTnOcnS.js";import"./useAnimationId-bf63GnmC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuinnI7K.js";import"./tooltipContext-ByK7JaF1.js";import"./ErrorBarContext-C9vIjqS1.js";import"./activeStyles-DItxUczd.js";import"./SetGraphicalItem-BSa8lGUR.js";import"./getZIndexFromUnknown-DCpeYOXF.js";import"./useEffectiveDataKey-CKHowKCW.js";import"./useZoomAwareAnimation-Bsw6Ylea.js";import"./omit-572MKni2.js";import"./isArguments-C5dUpGuG.js";import"./getRadiusAndStrokeWidthFromDot-uJ0dg6xN.js";import"./Curve-DVvh-IP3.js";import"./step-Bqp0A582.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ChaJYnJ0.js";import"./Dot-CmrpLDc5.js";import"./Symbols-DO0q3A5g.js";import"./symbol-BqQaDb1S.js";import"./getUniqPayload-Bq2Ki5WG.js";import"./uniqBy-DkaiuRKj.js";import"./iteratee-HWEoBxDo.js";import"./Cross-LRhlaPrg.js";import"./Sector-cSZY4uRF.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
