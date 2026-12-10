import{R as t}from"./iframe-BolOLLeG.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-BcStUS7S.js";import{R as h}from"./zIndexSlice-QOs94_CR.js";import{L as A}from"./LineChart-C41Oy9L8.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-BDVxgvS9.js";import{X as f}from"./XAxis-DCUTrsPG.js";import{L as E}from"./Legend-Y5BWX49E.js";import{L as i}from"./Line-CDVpXIUG.js";import{T as v}from"./Tooltip-CJvjc7Ry.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BFO7qubN.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./axisSelectors-DaG8gU40.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CvkO8fBn.js";import"./tags-1ets24TJ.js";import"./Layer-D3qv75IC.js";import"./types-CoWrQwE8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./RechartsWrapper-DZzXQygx.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Curve-DB9NQ1Dz.js";import"./step-CSlOLLEs.js";import"./useAnimationId-hohNbZxP.js";import"./dataEntryStyles-C_WOYYQY.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./activeStyles-DIwzImz2.js";import"./ErrorBarContext-CpLc34-o.js";import"./SetGraphicalItem-CPypnAa3.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./useEffectiveDataKey-DxguCrlz.js";import"./Cross-D_fgq5cK.js";import"./Rectangle-QzZ5gwgN.js";import"./util-Dxo8gN5i.js";import"./Sector-1iJXZpUW.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Wt as __namedExportsOrder,St as default};
