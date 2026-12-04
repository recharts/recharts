import{R as t}from"./iframe-h794G4Sj.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-Oaf1urWW.js";import{R as h}from"./zIndexSlice-fa8JD1c9.js";import{L as A}from"./LineChart-D979y5fK.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-Bg7wPc0r.js";import{X as f}from"./XAxis-B9e4GSpX.js";import{L as E}from"./Legend-DJBtnV0l.js";import{L as i}from"./Line-CE3hWgpI.js";import{T as v}from"./Tooltip-BKXagAT-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./Label-Cmvz8pQK.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./axisSelectors-SSDbeytH.js";import"./diverging-DqT7rVOj.js";import"./CartesianAxis-DEns_wVK.js";import"./Layer-op-XsDsj.js";import"./types-DUcX0zXJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D373awOc.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-m6iQ7cUB.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./Symbols-D0gQs-bd.js";import"./symbol-BTcFaYQk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B5euwL7Q.js";import"./uniqBy-DwccZsX1.js";import"./iteratee-CouMBgJB.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-PQYduJc7.js";import"./Curve-C2yn6o_B.js";import"./step-vZRgJBmN.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./dataEntryStyles-D-UKgLz5.js";import"./ActivePoints-EndlbhNH.js";import"./Dot-l0LL_Usk.js";import"./activeStyles-D-M9lTY0.js";import"./useAnimationId-B8KuKJI3.js";import"./ErrorBarContext-fL-metzF.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./useEffectiveDataKey-DNsSTqkn.js";import"./Cross-D1B54bXX.js";import"./Rectangle-BBTH01Ch.js";import"./util-Dxo8gN5i.js";import"./Sector-BweeIVHd.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
