import{R as t}from"./iframe-DLdkDnCo.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-0ZMEJ-x-.js";import{R as l}from"./zIndexSlice-Dkxmzuly.js";import{C as x}from"./ComposedChart-BDHVx-2C.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DRCzkTV2.js";import{L as a}from"./Line-D9WQO2QI.js";import{X as c}from"./XAxis-DiMSl5Xr.js";import{T as g}from"./Tooltip-c5JWUggd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-waWfWq.js";import"./get-cmkoey9f.js";import"./Label-BJDHvkpg.js";import"./Text-Ch06TSio.js";import"./ZIndexLayer-HC7k9Zo4.js";import"./index-C5h5c_0Q.js";import"./index-BAya1W3M.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-JOYQy9ew.js";import"./redux-toolkit.esm-CqYd7dE-.js";import"./axisSelectors--PkBx_9V.js";import"./diverging-DE8IlF0-.js";import"./CartesianAxis-O8_cpzUv.js";import"./Layer-BNobHra9.js";import"./types-Ck9_oUHR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CkKaQujs.js";import"./index-BFMZA2NY.js";import"./index-AMMkQQTt.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-svEf-cqP.js";import"./index-HO_UXn7o.js";import"./fillDefinitions-HZHSpTxS.js";import"./CartesianChart-igCvUYhL.js";import"./chartDataContext-GiBhSgwG.js";import"./CategoricalChart-D-XAn0iW.js";import"./dataEntryStyles-BamHPgQi.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-IV2Ban.js";import"./useAnimationId-BX-KYjYl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKQhu6ya.js";import"./tooltipContext-DLtFnjpQ.js";import"./ErrorBarContext-CjTWPL8a.js";import"./activeStyles-DBnmA3U5.js";import"./SetGraphicalItem-CxQOfdKS.js";import"./getZIndexFromUnknown-9aStWjx_.js";import"./useEffectiveDataKey-DSw7KNlT.js";import"./useZoomAwareAnimation--mmaRD6B.js";import"./omit-CMR4tmES.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DVzuFemX.js";import"./Curve-B9qEJMve.js";import"./step-vmui0ACo.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DAECKCKy.js";import"./Dot-BcbZiXMd.js";import"./Symbols-LOqBwCyL.js";import"./symbol-Cld_M3tj.js";import"./getUniqPayload-8mmxBOsn.js";import"./uniqBy-Cn1g9Wt8.js";import"./iteratee-IWMBO_rT.js";import"./Cross-d9g0M_wt.js";import"./Sector-CSU1lEYU.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
