import{R as r}from"./iframe-C_ZUne4V.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-BH2w2yVr.js";import{C as d}from"./CartesianGrid-DH_TlCG4.js";import{X as c}from"./XAxis-KYJyRJ9V.js";import{Y as y}from"./YAxis-COvp4J-4.js";import{S as h}from"./Scatter-Bsa_ySrj.js";import{E as e}from"./ErrorBar-DXXYQpYS.js";import{T as u}from"./Tooltip-CpxNSStV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C7Q7BuWb.js";import"./zIndexSlice-ByAxs1Yb.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./axisSelectors-CNgyiH1g.js";import"./polarAxisSelectors-BRku_jks.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CocGB4Zy.js";import"./index-COJ8zEZY.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./CartesianAxis-dXL7UU3D.js";import"./tags-1ets24TJ.js";import"./Layer-qUe5c4Pw.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./Label-DABxAoYM.js";import"./types-C8emQewL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-JN573F-v.js";import"./tooltipContext-Cp7J_7ix.js";import"./Curve-GXhok_Ac.js";import"./step-D16a3x70.js";import"./path-BBMZd4YL.js";import"./Symbols-CtgLBLpj.js";import"./symbol-8THK6fzq.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./ErrorBarContext-DsVssA69.js";import"./activeStyles-9gEEK7mz.js";import"./useAnimationId-8B_SvI0K.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./useEffectiveDataKey-BAw5iZDT.js";import"./CSSTransitionAnimate-Bp6FDgXK.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-96pXrz30.js";import"./Rectangle-Z4o8xtHg.js";import"./Sector-DXdOXiO_.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
