import{R as t}from"./iframe-BVZQhDQb.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-ChnKI8H8.js";import{R as l}from"./zIndexSlice-CvPFV0rE.js";import{C as x}from"./ComposedChart-_MlffmOe.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CIz1iPDu.js";import{L as a}from"./Line-BiCU8sJ9.js";import{X as c}from"./XAxis-CxqEoUs4.js";import{T as g}from"./Tooltip-C0TotN4r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMNI2eS.js";import"./get-cmkoey9f.js";import"./Label-DGHJNstg.js";import"./Text-us7rHdD6.js";import"./ZIndexLayer-Cuw0A80Z.js";import"./index-Z6N3ZeQa.js";import"./index-fpB_VrVG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFBvK-jd.js";import"./redux-toolkit.esm-G7AA5-HZ.js";import"./axisSelectors-C4CRZ3K2.js";import"./diverging-DoHiRESg.js";import"./CartesianAxis-D40kW6wB.js";import"./Layer-BGZuzTlK.js";import"./types-BvnuYHtS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CiDT9x5W.js";import"./index-D3f-t57o.js";import"./index-CQCfwvvM.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-ChWnDyRW.js";import"./index-Dzg4iVTy.js";import"./fillDefinitions-BqkedMrU.js";import"./CartesianChart-Cn2kve4d.js";import"./chartDataContext-Cb6rHOKi.js";import"./CategoricalChart-BvORztFy.js";import"./dataEntryStyles-DR0xnuIu.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DYvew1M6.js";import"./useAnimationId-BDIrplxq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-U11X9-O8.js";import"./tooltipContext-B_Ox_1ct.js";import"./ErrorBarContext-bBn0NzwS.js";import"./activeStyles-1Veyb6Gh.js";import"./SetGraphicalItem-D9-QUsd-.js";import"./getZIndexFromUnknown-BO045fSS.js";import"./useEffectiveDataKey-CSWAQicP.js";import"./useZoomAwareAnimation-1kPjf9aD.js";import"./omit-CPOsOxY8.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CfgS4t_-.js";import"./Curve-D2zvLt-9.js";import"./step-B09WOZ3Q.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DKniYuU2.js";import"./Dot-sgUC6VHk.js";import"./Symbols-DLHLz281.js";import"./symbol-CnPuIh6W.js";import"./getUniqPayload-Dby5CKyW.js";import"./uniqBy-Lcb6kwOB.js";import"./iteratee-Bwhr6qmM.js";import"./Cross-C4bHxJaB.js";import"./Sector-BJWEaKcz.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
