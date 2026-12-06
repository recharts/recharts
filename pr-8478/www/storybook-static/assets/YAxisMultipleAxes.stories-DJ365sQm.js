import{R as t}from"./iframe-ChkOjVo1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-bie8czvr.js";import{R as l}from"./zIndexSlice-B5qPy-HU.js";import{C as x}from"./ComposedChart-BlvBSE1b.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cjymy5kj.js";import{L as a}from"./Line-DFkGmg8B.js";import{X as c}from"./XAxis-CnYqOYu4.js";import{T as g}from"./Tooltip-BXX_SeiD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca3O8AjA.js";import"./get-cmkoey9f.js";import"./Label-qTcsspJg.js";import"./Text-C9Up6lBM.js";import"./ZIndexLayer-DvDVjHuZ.js";import"./index-DPDj6d14.js";import"./index-H0NdMV2N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BGlbFgQC.js";import"./redux-toolkit.esm-BAIYnOg6.js";import"./axisSelectors-CZ-kxmSp.js";import"./diverging-Bet9mRpx.js";import"./CartesianAxis-B843MIDA.js";import"./Layer-B8osybbB.js";import"./types-D9-Ld5Gu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtxvbLR8.js";import"./index-Bqt61pMX.js";import"./index-DnEmlp4P.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BZvmXymE.js";import"./index-CgkFDrKP.js";import"./fillDefinitions-CzowOK6Z.js";import"./CartesianChart-CAa7cVUP.js";import"./chartDataContext-CxJv8uUQ.js";import"./CategoricalChart-B6d7mTJM.js";import"./dataEntryStyles-BL9EraQi.js";import"./Rectangle-Y05HB1sH.js";import"./useAnimationId-DjPSVErI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TItXN5zQ.js";import"./tooltipContext-CKtqRDaB.js";import"./ErrorBarContext-DTXVhoWv.js";import"./activeStyles-D0gk6oxA.js";import"./SetGraphicalItem-NA4Iy81E.js";import"./getZIndexFromUnknown-B5kV5gur.js";import"./useEffectiveDataKey-DYBQo0jT.js";import"./useZoomAwareAnimation-CD5qWXpd.js";import"./omit-CJddXqjO.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DLcBzzKU.js";import"./Curve-CsGDquzK.js";import"./step-D6W8sHvW.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B3AB0fH_.js";import"./Dot-DBLbWSLf.js";import"./Symbols-C7hxtaPN.js";import"./symbol-T9dmNZU2.js";import"./getUniqPayload-anacnsV1.js";import"./uniqBy-D8NDXk1n.js";import"./iteratee-DGw9VqHE.js";import"./Cross-BetapdDW.js";import"./Sector-B2YsEhvp.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
