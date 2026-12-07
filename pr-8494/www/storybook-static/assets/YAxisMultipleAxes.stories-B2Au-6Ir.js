import{R as t}from"./iframe-BBMn1sxJ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B1wcDhKs.js";import{R as l}from"./zIndexSlice-BsYm3ca8.js";import{C as x}from"./ComposedChart-CI6aQ44V.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DOdBfZgW.js";import{L as a}from"./Line-1Tk7TO-4.js";import{X as c}from"./XAxis-nr-TMtuL.js";import{T as g}from"./Tooltip-DiZGpF8m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./Label-kOCJotbI.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./axisSelectors-DK-i1GTJ.js";import"./diverging-B2-3Q3Bt.js";import"./CartesianAxis-7dXThshP.js";import"./Layer-Bky8oXn0.js";import"./types-B1lFUxwx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./Rectangle-C9-epCBJ.js";import"./useAnimationId-DEBmBj8j.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./tooltipContext-BRgHFhjq.js";import"./ErrorBarContext-CiUhG46Q.js";import"./activeStyles-CkmBcNQE.js";import"./SetGraphicalItem-DiduNBlw.js";import"./getZIndexFromUnknown-DmRytxj0.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./omit-cI1M9o8N.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CtnWAUZ-.js";import"./Curve-Dmmo_wNe.js";import"./step-Dw86NFZ0.js";import"./path-BBMZd4YL.js";import"./ActivePoints--plJf-15.js";import"./Dot-Ceklb5fv.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./getUniqPayload-BFASjen-.js";import"./uniqBy-DRIwSCiT.js";import"./iteratee-mcCSx28o.js";import"./Cross-2px88o0V.js";import"./Sector-BVQLFJwN.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
