import{R as t}from"./iframe-n0R-qo-k.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-SMYAPNBo.js";import{R as h}from"./zIndexSlice-DpQccXB6.js";import{L as A}from"./LineChart-CekoMKjQ.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DDM2ifyC.js";import{X as f}from"./XAxis-Dk9-8pzu.js";import{L as E}from"./Legend-moKOCAAY.js";import{L as i}from"./Line-CoaD5qcu.js";import{T as v}from"./Tooltip-DXcsVtRa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./Label-BEkyf6a2.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-0QLi92rR.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./axisSelectors-Bue7I1_Q.js";import"./diverging-DQYEoo1I.js";import"./CartesianAxis-CCgIoqS3.js";import"./Layer-BVRvFnRe.js";import"./types-C0Qdcf98.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./RechartsWrapper-BhpwyTwf.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C4qpFTPH.js";import"./uniqBy-C9hM4Chc.js";import"./iteratee-D13Y98hF.js";import"./isArguments-vyF_Ms_Q.js";import"./getRadiusAndStrokeWidthFromDot-QTL7Cm8O.js";import"./Curve-D5BiVvLl.js";import"./step-C2f_oTK1.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./dataEntryStyles-B2F577YS.js";import"./ActivePoints-Dl6lfxRR.js";import"./Dot-m4jtuD0J.js";import"./activeStyles-DRXeQ7Ns.js";import"./useAnimationId-B4Tn4_vD.js";import"./ErrorBarContext-D3nQt_w3.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./Cross-CQ34MOTv.js";import"./Rectangle-0pC1KsTs.js";import"./util-Dxo8gN5i.js";import"./Sector-DQpCaAMz.js";const Ot={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},jt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
