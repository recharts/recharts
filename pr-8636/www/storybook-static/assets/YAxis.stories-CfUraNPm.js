import{R as t}from"./iframe-Dsf4R1hi.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-D8Vg1jik.js";import{R as h}from"./zIndexSlice-a35ZYKWU.js";import{L as A}from"./LineChart-BL_vAZSm.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-RuLa3I4y.js";import{X as f}from"./XAxis-GFcVOwYA.js";import{L as E}from"./Legend-DQqc6bhm.js";import{L as i}from"./Line-aLy8xqDJ.js";import{T as v}from"./Tooltip-BhRmCmEe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./Label-C__drpTz.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./axisSelectors-B4NF4FwL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-WlR_Etmx.js";import"./tags-1ets24TJ.js";import"./Layer-Dn7bSIgO.js";import"./types-strryqAR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-Bn0oCcIa.js";import"./index-JMu7Zzfv.js";import"./RechartsWrapper-BSmF3N5n.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./Symbols-9U-snZh5.js";import"./symbol-DVIr4Ff8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-DDTu7hRd.js";import"./dataEntryStyles-5361uwQc.js";import"./Curve-BLFEmlu-.js";import"./step-mbvGwLwX.js";import"./useAnimationId-cXl8wPCF.js";import"./ActivePoints-Ce9oseyZ.js";import"./Dot-VAyyb7EV.js";import"./activeStyles-CZGcldC2.js";import"./ErrorBarContext-DRldiGGC.js";import"./SetGraphicalItem-C32F-IcU.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./useEffectiveDataKey-BUYvxRNY.js";import"./Cross-DwTxnmwH.js";import"./Rectangle-D9GWBJpK.js";import"./util-Dxo8gN5i.js";import"./Sector-rGX9CXj5.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
