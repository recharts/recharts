import{R as r}from"./iframe-C0RgW427.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-B-EpFHBW.js";import{C as d}from"./CartesianGrid-D5Eu79Nm.js";import{X as c}from"./XAxis-HeWl-utb.js";import{Y as y}from"./YAxis-zVZFXc0c.js";import{S as h}from"./Scatter-Ua0i3orZ.js";import{E as e}from"./ErrorBar-DFFs7Qdp.js";import{T as u}from"./Tooltip-Df7MwBqH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-_XGaZafQ.js";import"./zIndexSlice-CDxFT96B.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./axisSelectors-BPs_fBGM.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CaHZ8VSp.js";import"./index-DtWG8i4l.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./CartesianAxis-DODlcWXy.js";import"./tags-1ets24TJ.js";import"./Layer-CMaqN6uA.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./Label-q7zZakHd.js";import"./types-2epqA8Gf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DFlupJa-.js";import"./tooltipContext-CN4S3CJW.js";import"./Curve-D-QKRAyl.js";import"./step-BtH6EWzr.js";import"./path-BBMZd4YL.js";import"./Symbols-DXIUVT2i.js";import"./symbol-CemGHbzk.js";import"./ActiveShapeUtils-CB2Yi_0P.js";import"./ErrorBarContext-90NCsIn-.js";import"./activeStyles-DtBJDYEF.js";import"./useAnimationId-BXEBwY9z.js";import"./SetGraphicalItem-DilKp3fX.js";import"./useEffectiveDataKey-6UU6eLtC.js";import"./CSSTransitionAnimate-DQINF7Cw.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-4_Uixb3-.js";import"./Rectangle-F67WZ61e.js";import"./Sector-GRGVumui.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
