import{R as t}from"./iframe-OjOHNDdg.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Dn6H9rXa.js";import{R as l}from"./zIndexSlice-Dfxo36Wg.js";import{C as x}from"./ComposedChart-DmU7CYvM.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C6RQjJw9.js";import{L as a}from"./Line-CKeSPFNM.js";import{X as c}from"./XAxis-_zLaSDpU.js";import{T as g}from"./Tooltip-kxB7IAne.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-84XZ6GW1.js";import"./get-cmkoey9f.js";import"./Label-C_FM9OHe.js";import"./Text-CnglbL_E.js";import"./ZIndexLayer-CMxm8wfW.js";import"./index-C5p6eujf.js";import"./index-CoIEx2NH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DmTRxYoY.js";import"./redux-toolkit.esm-DDZTPaYE.js";import"./axisSelectors-DKTJkEvF.js";import"./diverging-BYvDOzHo.js";import"./CartesianAxis-BHIXckrz.js";import"./Layer-B41CiNVH.js";import"./types-Bw6lI5Fv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtaBfb6T.js";import"./index-D5NzgEnj.js";import"./index-DfvG2a3C.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CLalLxnl.js";import"./index-Btalq1Y7.js";import"./fillDefinitions-BBQoItyl.js";import"./CartesianChart-CeCaCIDm.js";import"./chartDataContext-sBe6e4AX.js";import"./CategoricalChart-dao3ZN3z.js";import"./dataEntryStyles-Dlqv29lt.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-7boImCFx.js";import"./useAnimationId-DoxnEJQD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dih5sKGT.js";import"./tooltipContext-J2ZQ8pM0.js";import"./ErrorBarContext-ZIiXolko.js";import"./activeStyles-D2KQofY9.js";import"./SetGraphicalItem-5otbSzz5.js";import"./getZIndexFromUnknown-CsgPSYjZ.js";import"./useEffectiveDataKey-U0ycUmLc.js";import"./useZoomAwareAnimation-DX7wPLiR.js";import"./omit-TLDDo-Fa.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BYGFhxTA.js";import"./Curve-BCHXKs6D.js";import"./step-CNco5hHl.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BKiBGMUC.js";import"./Dot-ICxoRqLn.js";import"./Symbols-Bf8XSI4o.js";import"./symbol-CIRyXCIe.js";import"./getUniqPayload-CuGCW8Ql.js";import"./uniqBy-BQdp0tAn.js";import"./iteratee-BQX0Fq4I.js";import"./Cross-DL4HpmM3.js";import"./Sector-Q9yG-AiD.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
