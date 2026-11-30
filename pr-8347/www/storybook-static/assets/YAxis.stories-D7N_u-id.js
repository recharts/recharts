import{R as t}from"./iframe-J-4ClwUK.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-pz4IXaY3.js";import{R as h}from"./zIndexSlice-CwQiaR1h.js";import{L as A}from"./LineChart-C5bAZ8OI.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DR2fchii.js";import{X as f}from"./XAxis-B7bGP9Fi.js";import{L as E}from"./Legend-DmtuN4r9.js";import{L as i}from"./Line-BCSoQPRR.js";import{T as v}from"./Tooltip-C6_L7dfL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./Label-CUC5p2EF.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRhxoweP.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./axisSelectors-rqmL79Ja.js";import"./diverging-DnGYl3-d.js";import"./CartesianAxis-LS60JqxQ.js";import"./Layer-DF09xhci.js";import"./types-BKREQDDY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-DMuN7CeT.js";import"./index-nZGcz6aJ.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-ClKPYD9d.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./Symbols-D-RXn51K.js";import"./symbol-DSD_Ky-L.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DB9qf7jq.js";import"./uniqBy-BL73bwSZ.js";import"./iteratee-BMVN8-xH.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BDEV-IOS.js";import"./Curve-DkmJn-Z8.js";import"./step-D7E9c9EN.js";import"./dataEntryStyles-COt1_hxB.js";import"./ActivePoints-C2yR9GH0.js";import"./Dot-DV__w91_.js";import"./activeStyles-Blu-GUwl.js";import"./useAnimationId-tnbpkSUI.js";import"./ErrorBarContext-DUdysckz.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./useEffectiveDataKey-4cKohzl0.js";import"./Cross-DPX-rnKx.js";import"./Rectangle-DNYoX_AW.js";import"./util-Dxo8gN5i.js";import"./Sector-Dh1wsh4N.js";const Ot={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},jt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
