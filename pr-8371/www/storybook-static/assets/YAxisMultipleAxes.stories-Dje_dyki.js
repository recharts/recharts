import{R as t}from"./iframe-u1xCTAW2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DONpnTyB.js";import{R as l}from"./zIndexSlice-BuBApvkl.js";import{C as x}from"./ComposedChart-DADK0PYi.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DrJIoONg.js";import{L as a}from"./Line-DSPBC2pl.js";import{X as c}from"./XAxis-DtuVrTc_.js";import{T as g}from"./Tooltip-BEgY-Ukp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./Label-CxV6AjGt.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DPnnWi84.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./axisSelectors-Bp7MKrku.js";import"./diverging-BOsEBQmo.js";import"./CartesianAxis-Mj97baEt.js";import"./Layer-CaQKJFkG.js";import"./types-CUKKA6L7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DwrQi-1d.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./dataEntryStyles-WstE-dSO.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B00gqT_C.js";import"./useAnimationId-BTQzrLH6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./tooltipContext-DTwatc85.js";import"./ErrorBarContext-Cy665MFW.js";import"./activeStyles-in0opgbm.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./getZIndexFromUnknown-CsBoRY6T.js";import"./useEffectiveDataKey-DL1rIyOy.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./omit-Do8yEoON.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Do0we-vZ.js";import"./Curve-B8qUWD5P.js";import"./step-DWKfUSYT.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DIy9IpG7.js";import"./Dot-0eUAQZVH.js";import"./Symbols-sMIlV0cB.js";import"./symbol-Bk6FPoQI.js";import"./getUniqPayload-DwxYRAl6.js";import"./uniqBy-C7tCd9PP.js";import"./iteratee-QhEAgeIw.js";import"./Cross-SHrk9NEn.js";import"./Sector-DPliRjoe.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
