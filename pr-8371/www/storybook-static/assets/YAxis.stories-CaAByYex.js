import{R as t}from"./iframe-Up88LqYZ.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-hiVOYM70.js";import{R as h}from"./zIndexSlice-Bqzv1Vrs.js";import{L as A}from"./LineChart-BewbgngT.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-BPpSoIBh.js";import{X as f}from"./XAxis-v0ZrILeK.js";import{L as E}from"./Legend-P9cM5mbv.js";import{L as i}from"./Line-C94Ho38l.js";import{T as v}from"./Tooltip-B5PBi9n6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./Label-DXSXJGA_.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DrqEztzP.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./axisSelectors-CZobvgA8.js";import"./diverging-Cq1Dx5il.js";import"./CartesianAxis-C7RKxyTT.js";import"./Layer-BM2PQyEP.js";import"./types-DmRbSPeI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-YZWAHoL3.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C8kMVV9U.js";import"./uniqBy-ClVJHctL.js";import"./iteratee-BpSnbZuL.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dvd9y3u-.js";import"./Curve-CY7Id-qZ.js";import"./step-pJ2KIKCV.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./dataEntryStyles-BJbRcmSj.js";import"./ActivePoints-DeqYAhxC.js";import"./Dot-B1U2ql5z.js";import"./activeStyles-BELCiaeB.js";import"./useAnimationId-CfdE7oEX.js";import"./ErrorBarContext-B6QbeAXx.js";import"./SetGraphicalItem-BpjMToiT.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./useEffectiveDataKey-ffA8vEmV.js";import"./Cross-rEORcR2O.js";import"./Rectangle-D3sBIvEc.js";import"./util-Dxo8gN5i.js";import"./Sector-B1_ZID9E.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
