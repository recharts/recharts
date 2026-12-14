import{R as t}from"./iframe-BQQ7LNjA.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-_I0SbhRc.js";import{R as h}from"./zIndexSlice-CueNK9fB.js";import{L as A}from"./LineChart-ECbLa5i-.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-BfpCXs67.js";import{X as f}from"./XAxis-BIMytAqG.js";import{L as E}from"./Legend-DF239mcy.js";import{L as i}from"./Line-BERINlfW.js";import{T as v}from"./Tooltip-4encbFa6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BnlUmQ4I.js";import"./get-DkFe6FfX.js";import"./Label-Dn_-aLpZ.js";import"./Text-DY78xTpT.js";import"./ZIndexLayer-sQT3Y6f5.js";import"./index-6h_j41Pu.js";import"./index-D9uz8lPP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BMWQkbg0.js";import"./redux-toolkit.esm-B1tPIn1-.js";import"./axisSelectors-BleP32No.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CGi_YZVb.js";import"./tags-1ets24TJ.js";import"./Layer-Ddu8IsEk.js";import"./types-JVo7rChH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BFpzEVQb.js";import"./index-Bz5vaEY2.js";import"./index-Duoc_xYS.js";import"./RechartsWrapper-DLyxZj-Y.js";import"./index-DHx9KkVz.js";import"./fillDefinitions-ROnTBAQw.js";import"./CartesianChart-BGeV8UIH.js";import"./chartDataContext-CpnXRca9.js";import"./CategoricalChart-BqOqzNwJ.js";import"./Symbols-B3M6LaMv.js";import"./symbol-CguISrem.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Dd36C3fF.js";import"./Curve-BqNW9VNU.js";import"./step-DhOQsWDE.js";import"./useAnimationId-C-AyJ6kT.js";import"./dataEntryStyles-Dxzvhhll.js";import"./ActivePoints-Ds_-1KIm.js";import"./Dot-JgmMvYk8.js";import"./activeStyles-yrPlThZi.js";import"./ErrorBarContext-Blo8AB6b.js";import"./SetGraphicalItem-hieNMezS.js";import"./ActiveShapeUtils-kCWf-9Tb.js";import"./useEffectiveDataKey-VojwkpE5.js";import"./Cross-DFuQvMuw.js";import"./Rectangle-BE6pZ-O9.js";import"./util-Dxo8gN5i.js";import"./Sector-dUYtgRxI.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
