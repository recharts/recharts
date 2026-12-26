import{R as t}from"./iframe-B0vB2GFr.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-D4Y-01BW.js";import{R as h}from"./zIndexSlice-8LVCbFld.js";import{L as A}from"./LineChart-CxvG47qr.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DcmIV-J_.js";import{X as f}from"./XAxis-BaF5Yvee.js";import{L as E}from"./Legend-BM7VHsQ9.js";import{L as i}from"./Line-XqeX0g8z.js";import{T as v}from"./Tooltip-vAZ2YRJG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVy6H5Mt.js";import"./get-DkFe6FfX.js";import"./Label-Y7ntQSZI.js";import"./Text-BJPWTulq.js";import"./ZIndexLayer-Dwo66ks6.js";import"./index-BpTV6Z6e.js";import"./index-B-gE_MHi.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-xYgq6_b8.js";import"./redux-toolkit.esm-C4TS4EUA.js";import"./axisSelectors-Bx73eD81.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D_P_kF_d.js";import"./tags-1ets24TJ.js";import"./Layer-EI-c3BN7.js";import"./types-f5CHZZse.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B1acdyka.js";import"./index-CCAJ90hN.js";import"./index-C-hg7tso.js";import"./RechartsWrapper-D1pwYSxC.js";import"./index-CS3JiSPA.js";import"./fillDefinitions-DFB8gCl-.js";import"./CartesianChart-C7lOCfkD.js";import"./chartDataContext-DMfgXr4D.js";import"./CategoricalChart-C8vDCul_.js";import"./Symbols-BxpefH4i.js";import"./symbol-BaVgvfVY.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-B6uB1pSX.js";import"./step-D8zVBPrS.js";import"./zoomAnimationRegistry-D8HdMfk2.js";import"./useAnimationId-CDFZrKwl.js";import"./dataEntryStyles-ArRJ0hqR.js";import"./ActivePoints-BDbv6h-5.js";import"./Dot-G8z0diYH.js";import"./activeStyles-CZHp5ANF.js";import"./ErrorBarContext-CLtQNq9r.js";import"./SetGraphicalItem-Ctw_26P0.js";import"./useIsDotOffScreen-DiaH4ay3.js";import"./ActiveShapeUtils-I0cOe8uZ.js";import"./useEffectiveDataKey-CZ60B-aK.js";import"./Cross-CAWL-t6W.js";import"./Rectangle-C27-dppe.js";import"./util-Dxo8gN5i.js";import"./Sector-b1xX9ziQ.js";const Ot={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},jt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,jt as __namedExportsOrder,Ot as default};
