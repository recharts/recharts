import{R as t}from"./iframe-DKHvUdoo.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-BGfcY9b6.js";import{R as h}from"./zIndexSlice-Dqc8ejOg.js";import{L as A}from"./LineChart-6LO4xthm.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-Drs4vNqU.js";import{X as f}from"./XAxis-s4tpgkls.js";import{L as E}from"./Legend-Civ3-gMR.js";import{L as i}from"./Line-IhvL1hNT.js";import{T as v}from"./Tooltip-CQnKSnB6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8A4RDoi.js";import"./get-DkFe6FfX.js";import"./Label-VuGrtqZg.js";import"./Text-C4u3QOcr.js";import"./ZIndexLayer-BFlquoP7.js";import"./index-DjMRhHSR.js";import"./index-Ct3VeI2H.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-D_gjDqDo.js";import"./redux-toolkit.esm-BN5qzxzM.js";import"./zoomAnimationRegistry-Cl01_Agu.js";import"./renderedTicksSlice-68GQ9tSi.js";import"./index-CwuQLx6h.js";import"./index-04Yn_JrK.js";import"./axisSelectors-n76b2JY1.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-UE_degwi.js";import"./tags-1ets24TJ.js";import"./Layer-9DOU7S1-.js";import"./types-DXlEpXQg.js";import"./getTicks-qUU0jrDV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CtcNwQtM.js";import"./index--YR6MJbv.js";import"./fillDefinitions-BEh7Z2kv.js";import"./CartesianChart-dqrmwCbb.js";import"./chartDataContext-VyTg330r.js";import"./CategoricalChart-CHYKyhXr.js";import"./Symbols-BVVdmBB_.js";import"./symbol-DTDPHrPA.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-Dpff-F4o.js";import"./step-oXDK_IO0.js";import"./useAnimationId-BaAuwR9k.js";import"./dataEntryStyles-BpJ6m5nT.js";import"./ActivePoints-D-pnh7tE.js";import"./Dot-D0kHgRbp.js";import"./activeStyles-Dk15vKRI.js";import"./ErrorBarContext-BWbLXZL0.js";import"./SetGraphicalItem-BAY-wXNw.js";import"./useIsDotOffScreen-BynIG1L_.js";import"./ActiveShapeUtils-CUIY_ln-.js";import"./useEffectiveDataKey-Vn8zYJlC.js";import"./Cross-Bbbyzgge.js";import"./Rectangle-AXEoGgo-.js";import"./util-Dxo8gN5i.js";import"./Sector-Dub1Bs6_.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
