import{R as r}from"./iframe-DJbhjPvq.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-fe8C8imN.js";import{C as d}from"./CartesianGrid-Dyn3DK92.js";import{X as c}from"./XAxis-CxRo1I_2.js";import{Y as y}from"./YAxis-Cw9xebq3.js";import{S as h}from"./Scatter-vPFLUZPz.js";import{E as e}from"./ErrorBar-BAFhRc5b.js";import{T as u}from"./Tooltip-Ckwjnz5O.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D1x_j8ZY.js";import"./zIndexSlice-CFrAguTh.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./axisSelectors-OQZrqNTN.js";import"./viewport-By60vb6z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./getTicks-Cl0ZJQZo.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./CartesianAxis-B3nENN_s.js";import"./tags-1ets24TJ.js";import"./Layer-DAZ7KzAZ.js";import"./Label-DEqc5ZgL.js";import"./types-beW9__6A.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BQkbalEF.js";import"./tooltipContext-Drn64Qw2.js";import"./Curve-DACTxFJZ.js";import"./step-CofvfgXS.js";import"./path-BBMZd4YL.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./ErrorBarContext-CaWe7WO7.js";import"./activeRowSelectors-7FrH5-cB.js";import"./activeStyles-BtohoqKr.js";import"./useAnimationId-uaNdQCag.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./useEffectiveDataKey-CMJJ0yUW.js";import"./CSSTransitionAnimate--VHnTxj6.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-XuCHjRcE.js";import"./Rectangle-DptOoUtR.js";import"./Sector-BDMnF3Nz.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
