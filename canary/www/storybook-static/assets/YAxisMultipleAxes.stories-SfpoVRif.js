import{R as t}from"./iframe-NKnUPUei.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CRt90hVp.js";import{R as l}from"./zIndexSlice-CFgbRenr.js";import{C as x}from"./ComposedChart-CEgmjhfI.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-6dsauV2X.js";import{L as a}from"./Line-CpjdRNTt.js";import{X as c}from"./XAxis-DFFXpHoI.js";import{T as g}from"./Tooltip-CostEkLY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./Label-BGsqUgGl.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CRge828i.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./axisSelectors-LxwumFks.js";import"./diverging-DaR7Rb5F.js";import"./CartesianAxis-CqFAjo5M.js";import"./Layer-ByHTmY5Q.js";import"./types-DAW8AK5r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-WeGSjJiF.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./dataEntryStyles-B8NdqU6F.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cg6Htle1.js";import"./useAnimationId-DKBDZfNH.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DUSqC2Kv.js";import"./tooltipContext-BYdC9UfW.js";import"./ErrorBarContext-D4_J8GdK.js";import"./activeStyles-CHRfBdNS.js";import"./SetGraphicalItem-hmfhjggS.js";import"./getZIndexFromUnknown-Cq8xKCxc.js";import"./useEffectiveDataKey-C_nRlWvt.js";import"./useZoomAwareAnimation-Gw5ZNRN4.js";import"./omit-CoS53A6A.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dr-gv2pD.js";import"./Curve-Sh99PMRJ.js";import"./step-BDo-kAv5.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BXyFBEy5.js";import"./Dot-BWhB1Xvb.js";import"./Symbols-q9bCfGpr.js";import"./symbol-CzU7xSv4.js";import"./getUniqPayload-iSfAuSky.js";import"./uniqBy-B5Qnk7G3.js";import"./iteratee-nVI-GBhP.js";import"./Cross-TUJeVkyo.js";import"./Sector-B84X1LZ4.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
