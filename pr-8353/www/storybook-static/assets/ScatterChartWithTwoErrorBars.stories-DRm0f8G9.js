import{R as r}from"./iframe-Bk2FBlBy.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-BMRDssNo.js";import{C as d}from"./CartesianGrid-DjibNOU9.js";import{X as c}from"./XAxis-ClGWNf0X.js";import{Y as y}from"./YAxis-CrBTz1cM.js";import{S as h}from"./Scatter-B71UcUpj.js";import{E as e}from"./ErrorBar-BmpSpOKs.js";import{T as u}from"./Tooltip-BT_RX3XY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DQKq1xY_.js";import"./zIndexSlice-tCGZcXQA.js";import"./resolveDefaultProps-DFh6EgsU.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAEps62D.js";import"./index-Brn0fDV-.js";import"./index-Dl6OZ8wd.js";import"./axisSelectors-DBBdI7-R.js";import"./polarAxisSelectors-GfAITIDl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vbCcIHW7.js";import"./index-DC5iq4Ck.js";import"./index-Dhu7JZ85.js";import"./renderedTicksSlice-C71eb6yW.js";import"./index-BoS9pkYc.js";import"./fillDefinitions-BIvmW3H-.js";import"./CartesianChart-B7YMzi3b.js";import"./chartDataContext-B2uQtcqR.js";import"./CategoricalChart-D1qGgNKu.js";import"./CartesianAxis-B5eioDlB.js";import"./Layer-ENrpujxh.js";import"./Text-CvXm66kV.js";import"./ZIndexLayer-wWIZ3VAd.js";import"./Label-DfN9jVPU.js";import"./types-D1nXLJSd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BtlvDkz2.js";import"./activeStyles-DZGUfmOO.js";import"./useAnimationId-C3bFKbx1.js";import"./Curve-BzoFAxw2.js";import"./step-DfX3Ea8K.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DQIXhyrq.js";import"./Symbols-CxWsvbir.js";import"./symbol-D9wHgR8M.js";import"./ActiveShapeUtils-BTzHk83r.js";import"./ErrorBarContext-O05jMPK8.js";import"./SetGraphicalItem-DBfhrUx9.js";import"./useEffectiveDataKey-B6FamOhR.js";import"./CSSTransitionAnimate-ClT5BEzH.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-TLUz65Qy.js";import"./uniqBy-C0r1xD3w.js";import"./iteratee-B4KXBB42.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Bdm2O57H.js";import"./Rectangle-BfyDzSq1.js";import"./Sector-D7EPjuy8.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
