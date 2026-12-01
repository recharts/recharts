import{R as t}from"./iframe-EWH5tshr.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-D4yE4xYH.js";import{R as h}from"./zIndexSlice-C3ThPeXk.js";import{L as A}from"./LineChart-C_1UXhKZ.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-C4TTLz4M.js";import{X as f}from"./XAxis-BtVqpkkr.js";import{L as E}from"./Legend-cwy1D6DU.js";import{L as i}from"./Line-B9j51-UK.js";import{T as v}from"./Tooltip-BGtKXKyM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmIMyfPx.js";import"./get-cmkoey9f.js";import"./Label-WpjJqoZE.js";import"./Text-CI91-7--.js";import"./ZIndexLayer-WSJOtZ9l.js";import"./index-CcQLDyIr.js";import"./index-DM2dexhH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B6BZTlYm.js";import"./redux-toolkit.esm-BumURjDS.js";import"./axisSelectors-D1V0zpbG.js";import"./diverging-7-XvlrJG.js";import"./CartesianAxis-CiHQXf6A.js";import"./Layer-BcvZMeG6.js";import"./types-LLdztN5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-un00eF7I.js";import"./index-Ce8fsTWO.js";import"./index-Ckn__etI.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-sSwAU7VX.js";import"./index-BuNSL7Yk.js";import"./fillDefinitions-nGwKOL60.js";import"./CartesianChart-PqvMzzvx.js";import"./chartDataContext-DzGyUvMm.js";import"./CategoricalChart-Cq5-ArI0.js";import"./Symbols-Chs7ZlYW.js";import"./symbol-C_VWtPQb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-MWX6JYY5.js";import"./uniqBy-B84I1JJZ.js";import"./iteratee-CDOO3yMm.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-_qvB4qOK.js";import"./Curve-CyhSgaUK.js";import"./step-C0DzP1xS.js";import"./useZoomAwareAnimation-CihaVp1D.js";import"./dataEntryStyles-B5VQMlc3.js";import"./ActivePoints-BPX6hGKs.js";import"./Dot-B98Mc0N4.js";import"./activeStyles-DXqtIioo.js";import"./useAnimationId-peK3Or-f.js";import"./ErrorBarContext-DR6vKcIh.js";import"./SetGraphicalItem-BBVnV8SD.js";import"./ActiveShapeUtils-9tYo9Qqo.js";import"./useEffectiveDataKey-CypLMPTS.js";import"./Cross-B2yQuJTG.js";import"./Rectangle-CmTkzCWN.js";import"./util-Dxo8gN5i.js";import"./Sector-ChvBiGpx.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
