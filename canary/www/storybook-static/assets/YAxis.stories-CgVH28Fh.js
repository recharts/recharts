import{R as t}from"./iframe-Bzy1R4Mh.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-CpMHbikW.js";import{R as h}from"./zIndexSlice-C4QPC27d.js";import{L as A}from"./LineChart-7-m_fwSM.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-ceNpZHOY.js";import{X as f}from"./XAxis-BXDQCwlg.js";import{L as E}from"./Legend-fMbgxgwJ.js";import{L as i}from"./Line-Dgfq2-tp.js";import{T as v}from"./Tooltip-CXQuPLlk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOpdEupb.js";import"./get-cmkoey9f.js";import"./Label-kKpb4Fte.js";import"./Text-BMTq53UQ.js";import"./ZIndexLayer-wz74Nf0i.js";import"./index-CHYKbdsd.js";import"./index-DmsG4qNt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CV12QELh.js";import"./redux-toolkit.esm-DEiypeKc.js";import"./axisSelectors-DG2-qV7n.js";import"./diverging-D3o20Fs7.js";import"./CartesianAxis-CoBcgkgU.js";import"./Layer-BpmlSBDD.js";import"./types-W-9cEL2s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLrW7pAj.js";import"./index-DFOT62MM.js";import"./index-WDYe1ndX.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CbUFGcji.js";import"./index-CUOTM-ni.js";import"./fillDefinitions-CHIurma4.js";import"./CartesianChart-C2EVcsr3.js";import"./chartDataContext-BK_ClWNx.js";import"./CategoricalChart-Bxy3FbCY.js";import"./Symbols-CB_9kVvH.js";import"./symbol-CGVXWr22.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-YDu0XlnK.js";import"./uniqBy-doXxN27J.js";import"./iteratee-D-4cmkow.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CVnF6rC3.js";import"./Curve-Dw2nU5fn.js";import"./step-CNJ65p-f.js";import"./useZoomAwareAnimation-BpxSHT1o.js";import"./dataEntryStyles-CtrsEq_1.js";import"./ActivePoints-DBe1kSjD.js";import"./Dot-CymwkyqV.js";import"./activeStyles-DrXJZYoa.js";import"./useAnimationId-DPO7VrZV.js";import"./ErrorBarContext-Ceegd3QO.js";import"./SetGraphicalItem-ccTuiv5e.js";import"./ActiveShapeUtils-BtJkpRZv.js";import"./useEffectiveDataKey-BkgpALG7.js";import"./Cross-go01LItL.js";import"./Rectangle-Bk4SPnGN.js";import"./util-Dxo8gN5i.js";import"./Sector-DxB0YGT-.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
